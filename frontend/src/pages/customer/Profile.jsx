/**
 * Profile Page Component
 * 
 * User profile management:
 * - User information
 * - Order history
 * - Address management
 * - Payment methods
 * - Account settings
 */
export default function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E7] to-white pt-24">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#6B4423] mb-8">My Profile</h1>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* User Info Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-[#6B4423] mb-4">Account Information</h2>
            <p className="text-gray-500 mb-4">User details will appear here</p>
            <button className="bg-[#FF8C42] text-white px-4 py-2 rounded hover:bg-[#E67E33]">
              Edit Profile
            </button>
          </div>

          {/* Order History */}
          <div className="md:col-span-2 bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-[#6B4423] mb-4">Order History</h2>
            <p className="text-gray-500">Your orders will appear here</p>
          </div>
        </div>
      </div>
    </div>
  )
}
