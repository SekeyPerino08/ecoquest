'use client';
// Login component: Handles user authentication with form input, submission simulation, and redirect on success
import { useState } from 'react';

export default function Login() {
  // State for form inputs and UI states
  const [email, setEmail] = useState(''); // Email input value
  const [password, setPassword] = useState(''); // Password input value
  const [error, setError] = useState(''); // Error message display
  const [loading, setLoading] = useState(false); // Loading state for submission

  // Handle form submission: Prevent default, set loading, simulate API call, redirect or show error
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page reload
    setLoading(true); // Show loading state
    setError(''); // Clear previous errors
    try {
      // Simulate API call with 1-second delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Redirect to dashboard on success
      window.location.href = '/dashboard';
    } catch (err) {
      // Show error message on failure
      setError('Invalid credentials');
    } finally {
      // Reset loading state
      setLoading(false);
    }
  };

  return (
    // Main container: Full height screen, centered flex layout with dark linear gradient background
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Form container: Max width, semi-transparent dark background, rounded, shadowed, white text */}
      <div className="max-w-md w-full bg-gray-800 bg-opacity-50 rounded-lg shadow-lg p-8 text-white">
        {/* Title: Large bold centered heading */}
        <h1 className="text-2xl font-bold text-center mb-2">Login</h1>
        {/* Subtitle: Light gray centered text */}
        <p className="text-gray-300 text-center mb-6">Sign in to your account</p>
        {/* Error display: Red text if error exists */}
        {error && <p className="text-red-400 mb-4 text-sm">{error}</p>}
        {/* Form: Vertical spacing between elements */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input group */}
          <div>
            {/* Email label: Small, medium weight, light gray */}
            <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-1">Email</label>
            {/* Email input: Full width, dark background, white text, focus ring blue */}
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // Update email state on change
              required
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            />
          </div>
          {/* Password input group */}
          <div>
            {/* Password label: Same styling as email label */}
            <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-1">Password</label>
            {/* Password input: Same styling as email input, type password */}
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // Update password state on change
              required
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            />
          </div>
          {/* Submit button: Full width, blue background, disabled state gray, loading text */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition duration-200"
          >
            {loading ? 'Logging in...' : 'Login'} {/* Conditional text based on loading */}
          </button>
        </form>
        {/* Forgot password link: Centered, blue text with hover underline */}
        <p className="text-center mt-4">
          <a href="/forgot-password" className="text-blue-400 hover:text-blue-300 hover:underline transition duration-150">Forgot password?</a>
        </p>
      </div>
    </div>
  );
}
