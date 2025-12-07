import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Business Street, Suite 100, New York, NY 10001',
      color: 'text-blue-600'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      color: 'text-green-600'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'contact@company.com',
      color: 'text-red-600'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Mon - Fri: 9:00 AM - 6:00 PM',
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
        <div className="space-y-4">
          {contactDetails.map((detail, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className={`${detail.color} bg-gray-50 p-3 rounded-lg`}>
                <detail.icon className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{detail.title}</h4>
                <p className="text-gray-600 mt-1">{detail.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <h3 className="text-xl font-semibold mb-4">Need Help?</h3>
        <p className="text-blue-100 mb-4">
          Our support team is here to assist you with any questions or concerns you may have.
        </p>
        <div className="space-y-2">
          <p className="text-sm text-blue-100">• Average response time: 2 hours</p>
          <p className="text-sm text-blue-100">• Support available in multiple languages</p>
          <p className="text-sm text-blue-100">• 24/7 emergency support line</p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;