import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, AlertTriangle, FileText, Bug, ClipboardList, Search } from 'lucide-react';

const QACaseStudy: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'plan' | 'cases' | 'bugs'>('plan');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack} 
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold">QA Case Study</h1>
              <p className="text-xs text-slate-400">Project: StyleStore E-Commerce App</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm bg-blue-600 px-3 py-1 rounded-full font-medium">
            <CheckCircle className="w-4 h-4" /> Manual Testing
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-slate-200 pb-1">
          <button 
            onClick={() => setActiveTab('plan')}
            className={`flex items-center gap-2 pb-3 px-2 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'plan' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" /> Test Plan
          </button>
          <button 
            onClick={() => setActiveTab('cases')}
            className={`flex items-center gap-2 pb-3 px-2 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'cases' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ClipboardList className="w-4 h-4" /> Test Cases
          </button>
          <button 
            onClick={() => setActiveTab('bugs')}
            className={`flex items-center gap-2 pb-3 px-2 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'bugs' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Bug className="w-4 h-4" /> Bug Reports & Analysis
          </button>
        </div>

        {/* Content Area */}
        <div className="animate-fade-in">
          
          {/* TEST PLAN SECTION */}
          {activeTab === 'plan' && (
            <div className="space-y-6 max-w-4xl">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
                  <Search className="w-5 h-5 text-blue-500" /> Scope & Objectives
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 mb-4">
                    The objective of this testing phase is to validate the functionality, usability, and reliability of the 
                    <strong> StyleStore E-Commerce Checkout Flow</strong>. The focus is on manual functional testing to ensure 
                    users can successfully browse products, add them to the cart, and complete a purchase without errors.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                      <h3 className="font-semibold text-blue-800 mb-2">In Scope</h3>
                      <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                        <li>Product Search & Filtering functionality</li>
                        <li>Add to Cart (Single & Multiple items)</li>
                        <li>Cart Management (Update Quantity, Remove)</li>
                        <li>Checkout Form Validation</li>
                        <li>Responsive Layout (Mobile/Desktop)</li>
                      </ul>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                      <h3 className="font-semibold text-red-800 mb-2">Out of Scope</h3>
                      <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                        <li>Payment Gateway Integration (Third-party)</li>
                        <li>Backend API Performance Testing</li>
                        <li>User Registration/Login Flow</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold mb-4 text-slate-900">Testing Environment</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3 border rounded-lg bg-slate-50">
                    <span className="text-xs text-slate-500 uppercase font-bold">Browser</span>
                    <p className="font-medium">Chrome v122, Firefox v115</p>
                  </div>
                  <div className="p-3 border rounded-lg bg-slate-50">
                    <span className="text-xs text-slate-500 uppercase font-bold">OS</span>
                    <p className="font-medium">Windows 11, Android 13</p>
                  </div>
                  <div className="p-3 border rounded-lg bg-slate-50">
                    <span className="text-xs text-slate-500 uppercase font-bold">Tools</span>
                    <p className="font-medium">Jira, Manual Execution</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TEST CASES SECTION */}
          {activeTab === 'cases' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4 whitespace-nowrap">ID</th>
                      <th className="px-6 py-4">Test Scenario</th>
                      <th className="px-6 py-4 w-1/3">Test Steps</th>
                      <th className="px-6 py-4 w-1/4">Expected Result</th>
                      <th className="px-6 py-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">TC-001</td>
                      <td className="px-6 py-4 font-medium">Add Product to Cart</td>
                      <td className="px-6 py-4 text-slate-600">
                        1. Navigate to Product Page<br/>
                        2. Click "Add to Cart" button<br/>
                        3. Open Cart Drawer
                      </td>
                      <td className="px-6 py-4 text-slate-600">Product should appear in cart with correct name and price. Badge count increases.</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Pass
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">TC-002</td>
                      <td className="px-6 py-4 font-medium">Update Item Quantity</td>
                      <td className="px-6 py-4 text-slate-600">
                        1. In Cart, click (+) button<br/>
                        2. Verify Subtotal calculation<br/>
                        3. Click (-) until quantity is 1
                      </td>
                      <td className="px-6 py-4 text-slate-600">Quantity updates instantly. Total price reflects (Price * Qty). Item remains when Qty is 1.</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Pass
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 bg-red-50/30">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">TC-003</td>
                      <td className="px-6 py-4 font-medium">Checkout Form Validation</td>
                      <td className="px-6 py-4 text-slate-600">
                        1. Proceed to Checkout<br/>
                        2. Leave "Email" field empty<br/>
                        3. Click "Place Order"
                      </td>
                      <td className="px-6 py-4 text-slate-600">System should show "Email is required" error message. Order should not proceed.</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Fail
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">TC-004</td>
                      <td className="px-6 py-4 font-medium">Remove Item from Cart</td>
                      <td className="px-6 py-4 text-slate-600">
                        1. Add item to cart<br/>
                        2. Click Trash/Delete icon
                      </td>
                      <td className="px-6 py-4 text-slate-600">Item is removed from list. Subtotal updates to 0 (if empty).</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Pass
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BUG REPORTS SECTION */}
          {activeTab === 'bugs' && (
            <div className="space-y-8">
              {/* Bug Report Card */}
              <div className="bg-white rounded-xl shadow-sm border border-red-200 overflow-hidden">
                <div className="bg-red-50 px-6 py-3 border-b border-red-100 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-red-700 font-bold">
                    <Bug className="w-5 h-5" /> BUG-102: Checkout allows empty email submission
                  </div>
                  <span className="px-3 py-1 bg-red-200 text-red-800 text-xs font-bold rounded uppercase">High Priority</span>
                </div>
                <div className="p-6 grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-bold text-slate-500 uppercase mb-1">Description</h4>
                      <p className="text-slate-700">The checkout form fails to validate the email input field. Users can proceed to the "Order Success" screen without providing an email address.</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-500 uppercase mb-1">Steps to Reproduce</h4>
                      <ol className="list-decimal list-inside text-sm text-slate-600 space-y-1">
                        <li>Add any item to the cart.</li>
                        <li>Click "Proceed to Checkout".</li>
                        <li>Fill in Name and Address.</li>
                        <li>Leave Email field <strong>blank</strong>.</li>
                        <li>Click "Pay Now".</li>
                      </ol>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-slate-500 uppercase mb-1">Actual Result</h4>
                        <p className="text-sm text-slate-600">System accepts the empty field and redirects to success page.</p>
                    </div>
                  </div>
                  
                  {/* Mock Screenshot Area */}
                  <div className="bg-slate-100 rounded-lg border border-slate-200 p-2 flex flex-col items-center justify-center min-h-[200px]">
                     <div className="w-full max-w-xs bg-white rounded border border-slate-300 p-4 shadow-sm opacity-90">
                        <div className="h-4 bg-slate-200 w-1/3 mb-4 rounded"></div>
                        <div className="space-y-3">
                            <div className="h-8 border border-slate-300 rounded w-full flex items-center px-2 text-xs text-slate-400">John Doe</div>
                            <div className="h-8 border-2 border-red-400 rounded w-full flex items-center px-2 text-xs text-transparent bg-red-50 relative">
                                <span className="sr-only">Empty Input</span>
                                <AlertTriangle className="absolute right-2 w-4 h-4 text-red-500" />
                            </div>
                            <div className="h-8 bg-blue-600 rounded w-full"></div>
                        </div>
                     </div>
                     <p className="text-xs text-slate-400 mt-2 italic">Screenshot: Form submission with empty email</p>
                  </div>
                </div>
              </div>

              {/* Root Cause Analysis */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-indigo-500" /> Root Cause Analysis (RCA)
                </h3>
                <div className="prose prose-slate max-w-none">
                    <p className="mb-4">
                        <strong>Issue:</strong> Lack of Email Validation in Checkout Form.<br/>
                        <strong>Analysis:</strong> Upon inspecting the React component handling the form submission (`CheckoutForm.tsx`), it was discovered that the validation logic for the email field was commented out during the previous sprint for debugging purposes and was not uncommented before deployment.
                    </p>
                    <div className="bg-slate-900 text-slate-300 p-4 rounded-lg font-mono text-sm overflow-x-auto">
{`// handleSubmit function
const handleSubmit = (e) => {
  e.preventDefault();
  // if (!email.includes('@')) {  <-- CAUSE: Logic commented out
  //    setError('Invalid Email');
  //    return;
  // }
  processOrder();
};`}
                    </div>
                    <p className="mt-4">
                        <strong>Corrective Action:</strong> Uncomment the validation logic and add a stronger Regex check for email formats. Added a unit test to prevent regression.
                    </p>
                </div>
              </div>

            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default QACaseStudy;