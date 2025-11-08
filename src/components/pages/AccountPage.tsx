import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { User, Package, Heart, Settings, LogOut } from 'lucide-react';

interface AccountPageProps {
  onNavigateToProduct: (productId: number) => void;
}

export function AccountPage({ onNavigateToProduct }: AccountPageProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'settings'>('profile');

  const mockOrders = [
    {
      id: "ORD123456",
      date: "Oct 15, 2025",
      status: "Delivered",
      total: 899,
      items: [
        { id: 1, name: "Elegance Chronograph", price: 899, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=100&h=100&fit=crop" }
      ]
    },
    {
      id: "ORD123455",
      date: "Sep 28, 2025",
      status: "In Transit",
      total: 1299,
      items: [
        { id: 3, name: "Classic Heritage", price: 1299, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=100&h=100&fit=crop" }
      ]
    }
  ];

  const mockWishlist = [
    { id: 5, name: "Metropolitan Gold", price: 1899, image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=200&h=200&fit=crop" },
    { id: 7, name: "Moonphase Classic", price: 1599, image: "https://images.unsplash.com/photo-1611843467160-25afb8df1074?w=200&h=200&fit=crop" }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl mb-8">My Account</h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'profile' ? 'bg-black text-white' : 'hover:bg-gray-100'
                }`}
              >
                <User className="w-5 h-5" />
                Profile
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'orders' ? 'bg-black text-white' : 'hover:bg-gray-100'
                }`}
              >
                <Package className="w-5 h-5" />
                Orders
              </button>
              <button
                onClick={() => setActiveTab('wishlist')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'wishlist' ? 'bg-black text-white' : 'hover:bg-gray-100'
                }`}
              >
                <Heart className="w-5 h-5" />
                Wishlist
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'settings' ? 'bg-black text-white' : 'hover:bg-gray-100'
                }`}
              >
                <Settings className="w-5 h-5" />
                Settings
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors">
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-2xl mb-6">Profile Information</h2>
                <form className="space-y-6">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
                      <User className="w-12 h-12 text-gray-400" />
                    </div>
                    <Button variant="outline">Change Photo</Button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" defaultValue="John" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" defaultValue="Smith" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="john.smith@example.com" />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="+1 (555) 123-4567" />
                  </div>

                  <Button>Save Changes</Button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 lg:p-8 shadow-sm">
                  <h2 className="text-2xl mb-6">Order History</h2>
                  <div className="space-y-6">
                    {mockOrders.map(order => (
                      <div key={order.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex flex-wrap justify-between items-start mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Order {order.id}</p>
                            <p className="text-sm text-gray-600">{order.date}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            order.status === 'Delivered' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="space-y-4">
                          {order.items.map(item => (
                            <div key={item.id} className="flex gap-4">
                              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                                <ImageWithFallback
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <p>{item.name}</p>
                                <p className="text-sm text-gray-600">${item.price}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                          <p>Total: ${order.total}</p>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">Track Order</Button>
                            <Button variant="outline" size="sm">View Details</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-2xl mb-6">My Wishlist</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {mockWishlist.map(item => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="mb-2">{item.name}</h3>
                      <p className="text-xl mb-4">${item.price}</p>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1"
                          onClick={() => onNavigateToProduct(item.id)}
                        >
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">Remove</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-xl p-6 lg:p-8 shadow-sm">
                <h2 className="text-2xl mb-6">Account Settings</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-4">Password</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input id="currentPassword" type="password" />
                      </div>
                      <div>
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input id="newPassword" type="password" />
                      </div>
                      <div>
                        <Label htmlFor="confirmPassword">Confirm New Password</Label>
                        <Input id="confirmPassword" type="password" />
                      </div>
                      <Button>Update Password</Button>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="mb-4">Email Preferences</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">Receive promotional emails</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">Order updates and notifications</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">New product announcements</span>
                      </label>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-red-600 mb-4">Danger Zone</h3>
                    <Button variant="destructive">Delete Account</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
