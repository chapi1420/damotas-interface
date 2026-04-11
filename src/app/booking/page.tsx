'use client'

import { useState } from 'react'

const steps = [
  { id: 1, name: 'Service Selection' },
  { id: 2, name: 'Dentist Selection' },
  { id: 3, name: 'Date & Time' },
  { id: 4, name: 'Confirmation' },
]

export default function Booking() {
  const [currentStep, setCurrentStep] = useState(1)

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-8">Book Your Appointment</h1>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step.id <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step.id}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-12 h-1 ${
                    step.id < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">{steps[currentStep - 1].name}</h2>
          {currentStep === 1 && (
            <div>
              <p className="mb-4">Select a service:</p>
              <div className="space-y-2">
                <button className="w-full text-left p-3 border rounded hover:bg-gray-50">
                  General Checkup
                </button>
                <button className="w-full text-left p-3 border rounded hover:bg-gray-50">
                  Cleaning
                </button>
                <button className="w-full text-left p-3 border rounded hover:bg-gray-50">
                  Filling
                </button>
              </div>
            </div>
          )}
          {currentStep === 2 && (
            <div>
              <p className="mb-4">Select a dentist:</p>
              <div className="space-y-2">
                <button className="w-full text-left p-3 border rounded hover:bg-gray-50">
                  Dr. Smith - General Dentistry
                </button>
                <button className="w-full text-left p-3 border rounded hover:bg-gray-50">
                  Dr. Johnson - Orthodontics
                </button>
              </div>
            </div>
          )}
          {currentStep === 3 && (
            <div>
              <p className="mb-4">Select date and time:</p>
              <input type="date" className="w-full p-2 border rounded mb-2" />
              <div className="grid grid-cols-3 gap-2">
                <button className="p-2 border rounded hover:bg-gray-50">9:00 AM</button>
                <button className="p-2 border rounded hover:bg-gray-50">10:00 AM</button>
                <button className="p-2 border rounded hover:bg-gray-50">11:00 AM</button>
              </div>
            </div>
          )}
          {currentStep === 4 && (
            <div>
              <p className="mb-4">Confirm your booking:</p>
              <div className="bg-gray-50 p-4 rounded">
                <p>Service: General Checkup</p>
                <p>Dentist: Dr. Smith</p>
                <p>Date & Time: 2024-04-15 9:00 AM</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
            disabled={currentStep === 4}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            {currentStep === 4 ? 'Confirm' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}