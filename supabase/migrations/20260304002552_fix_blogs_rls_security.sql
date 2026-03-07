/*
  # Fix RLS Security Issues for Blogs Table

  ## Changes Made
  
  1. **Add user_id column for proper ownership tracking**
     - Added `user_id` (uuid) column to link blogs to authenticated users
     - Set foreign key constraint to auth.users
  
  2. **Drop existing insecure policies**
     - Removed "Authenticated users can create blogs" policy (WITH CHECK always true)
     - Removed "Users can update their own blogs" policy (uses auth.uid() without select)
     - Removed "Users can delete their own blogs" policy (uses auth.uid() without select)
  
  3. **Create optimized and secure policies**
     - INSERT policy: Ensures user_id matches authenticated user
     - UPDATE policy: Uses (select auth.uid()) for better performance, checks ownership
     - DELETE policy: Uses (select auth.uid()) for better performance, checks ownership
  
  4. **Performance Optimization**
     - All policies now use (select auth.uid()) instead of auth.uid()
     - This prevents re-evaluation of auth function for each row
     - Significantly improves query performance at scale
  
  ## Security Improvements
  - Proper ownership validation on INSERT (no longer allows unrestricted access)
  - Ownership tracked via user_id foreign key
  - All policies now follow Supabase best practices
*/

-- Add user_id column to track blog ownership
ALTER TABLE blogs 
ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;

-- Drop existing insecure/unoptimized policies
DROP POLICY IF EXISTS "Authenticated users can create blogs" ON blogs;
DROP POLICY IF EXISTS "Users can update their own blogs" ON blogs;
DROP POLICY IF EXISTS "Users can delete their own blogs" ON blogs;

-- Create optimized and secure INSERT policy
CREATE POLICY "Authenticated users can create their own blogs"
  ON blogs
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

-- Create optimized UPDATE policy with proper ownership check
CREATE POLICY "Users can update their own blogs"
  ON blogs
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

-- Create optimized DELETE policy with proper ownership check
CREATE POLICY "Users can delete their own blogs"
  ON blogs
  FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));