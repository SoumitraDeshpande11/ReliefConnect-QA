const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Need = require('../models/Need');
const Donation = require('../models/Donation');
const Alert = require('../models/Alert');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Drop collections to remove any indexes
    await mongoose.connection.db.dropCollection('users').catch(() => {});
    await mongoose.connection.db.dropCollection('needs').catch(() => {});
    await mongoose.connection.db.dropCollection('donations').catch(() => {});
    await mongoose.connection.db.dropCollection('alerts').catch(() => {});
    console.log('🗑️  Cleared existing data');

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@reliefconnect.com',
      password: 'admin123',
      role: 'admin',
      phone: '+91-9876543210',
      verified: true
    });
    console.log('✅ Admin created');

    // Create Volunteers
    const volunteers = await User.create([
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        password: 'volunteer123',
        role: 'volunteer',
        skills: ['First Aid', 'Search and Rescue', 'Medical Support'],
        availability: 'available',
        phone: '+91-9876543211',
        location: {
          address: 'Mumbai, Maharashtra',
          lat: 19.0760,
          lng: 72.8777
        }
      },
      {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        password: 'volunteer123',
        role: 'volunteer',
        skills: ['Food Distribution', 'Counseling', 'Teaching'],
        availability: 'available',
        phone: '+91-9876543212',
        location: {
          address: 'Delhi',
          lat: 28.7041,
          lng: 77.1025
        }
      },
      {
        name: 'Amit Patel',
        email: 'amit@example.com',
        password: 'volunteer123',
        role: 'volunteer',
        skills: ['Construction', 'Engineering', 'Logistics'],
        availability: 'busy',
        phone: '+91-9876543213',
        location: {
          address: 'Gujarat',
          lat: 23.0225,
          lng: 72.5714
        }
      }
    ]);
    console.log('✅ Volunteers created');

    // Create NGOs
    const ngos = await User.create([
      {
        name: 'Red Cross Relief',
        email: 'redcross@example.com',
        password: 'ngo123',
        role: 'ngo',
        organizationName: 'Red Cross Relief India',
        phone: '+91-9876543214',
        verified: true,
        location: {
          address: 'Chennai, Tamil Nadu',
          lat: 13.0827,
          lng: 80.2707
        }
      },
      {
        name: 'Hope Foundation',
        email: 'hope@example.com',
        password: 'ngo123',
        role: 'ngo',
        organizationName: 'Hope Foundation',
        phone: '+91-9876543215',
        verified: true,
        location: {
          address: 'Kolkata, West Bengal',
          lat: 22.5726,
          lng: 88.3639
        }
      }
    ]);
    console.log('✅ NGOs created');

    // Create Donors
    const donors = await User.create([
      {
        name: 'Suresh Gupta',
        email: 'suresh@example.com',
        password: 'donor123',
        role: 'donor',
        phone: '+91-9876543216',
        location: {
          address: 'Bangalore, Karnataka',
          lat: 12.9716,
          lng: 77.5946
        }
      },
      {
        name: 'Anita Desai',
        email: 'anita@example.com',
        password: 'donor123',
        role: 'donor',
        phone: '+91-9876543217',
        location: {
          address: 'Pune, Maharashtra',
          lat: 18.5204,
          lng: 73.8567
        }
      }
    ]);
    console.log('✅ Donors created');

    // Create Needs (Flood Scenario in Kerala)
    const needs = await Need.create([
      {
        title: 'Urgent: Food Packets for 500 Families',
        description: 'Severe flooding in Kerala has displaced over 500 families. We urgently need food packets containing rice, dal, oil, and basic groceries for immediate distribution.',
        type: 'food',
        quantity: '500 packets',
        urgency: 'critical',
        location: {
          address: 'Alappuzha, Kerala',
          lat: 9.4981,
          lng: 76.3388
        },
        status: 'approved',
        postedBy: ngos[0]._id,
        approvedBy: admin._id
      },
      {
        title: 'Emergency Medical Supplies Required',
        description: 'Relief camp urgently needs antibiotics, bandages, antiseptic solutions, and basic medicines for treating flood-affected victims with injuries and infections.',
        type: 'medicine',
        quantity: '1000 units',
        urgency: 'critical',
        location: {
          address: 'Ernakulam, Kerala',
          lat: 9.9312,
          lng: 76.2673
        },
        status: 'approved',
        postedBy: ngos[0]._id,
        approvedBy: admin._id
      },
      {
        title: 'Temporary Shelter Tents Needed',
        description: 'We need 200 waterproof tents to provide temporary shelter for families whose homes have been completely submerged in floodwaters.',
        type: 'shelter',
        quantity: '200 tents',
        urgency: 'high',
        location: {
          address: 'Thrissur, Kerala',
          lat: 10.5276,
          lng: 76.2144
        },
        status: 'approved',
        postedBy: ngos[1]._id,
        approvedBy: admin._id
      },
      {
        title: 'Clean Drinking Water Supply',
        description: 'Flood has contaminated all water sources. Need 5000 liters of clean drinking water and water purification tablets for the affected community.',
        type: 'other',
        quantity: '5000 liters + tablets',
        urgency: 'critical',
        location: {
          address: 'Kollam, Kerala',
          lat: 8.8932,
          lng: 76.6141
        },
        status: 'approved',
        postedBy: ngos[1]._id,
        approvedBy: admin._id
      },
      {
        title: 'Clothing and Blankets for Children',
        description: 'Urgent need for children\'s clothing (ages 2-15) and warm blankets as many families lost everything in the floods.',
        type: 'clothing',
        quantity: '300 sets',
        urgency: 'high',
        location: {
          address: 'Kottayam, Kerala',
          lat: 9.5916,
          lng: 76.5222
        },
        status: 'pending',
        postedBy: ngos[0]._id
      },
      {
        title: 'Volunteers Needed for Relief Distribution',
        description: 'We need 50 volunteers to help with packaging and distributing relief materials to flood-affected areas across Kerala.',
        type: 'volunteers',
        quantity: '50 volunteers',
        urgency: 'medium',
        location: {
          address: 'Thiruvananthapuram, Kerala',
          lat: 8.5241,
          lng: 76.9366
        },
        status: 'approved',
        postedBy: ngos[1]._id,
        approvedBy: admin._id
      }
    ]);
    console.log('✅ Needs created (Flood Scenario)');

    // Create Donations
    const donations = await Donation.create([
      {
        donor: donors[0]._id,
        need: needs[0]._id,
        donationType: 'money',
        amount: 50000,
        message: 'Hope this helps the affected families. Stay strong!',
        status: 'pledged'
      },
      {
        donor: donors[1]._id,
        need: needs[1]._id,
        donationType: 'item',
        itemType: 'Medical Kit',
        quantity: '50 kits',
        message: 'Donating first aid kits with medicines',
        status: 'delivered'
      },
      {
        donor: donors[0]._id,
        need: needs[2]._id,
        donationType: 'money',
        amount: 100000,
        message: 'For purchasing tents and shelter materials',
        status: 'pledged'
      },
      {
        donor: donors[1]._id,
        need: needs[3]._id,
        donationType: 'item',
        itemType: 'Water Purification Tablets',
        quantity: '1000 tablets',
        message: 'Providing water purification support',
        status: 'pledged'
      }
    ]);
    console.log('✅ Donations created');

    // Create Alerts
    const alerts = await Alert.create([
      {
        title: '🚨 CRITICAL: Heavy Rainfall Warning',
        message: 'Kerala Meteorological Department has issued a red alert for next 48 hours. All residents in low-lying areas must evacuate immediately to relief camps. Contact emergency helpline: 1077',
        severity: 'critical',
        location: {
          address: 'Kerala State',
          lat: 10.8505,
          lng: 76.2711
        },
        createdBy: admin._id,
        active: true
      },
      {
        title: '📍 New Relief Camp Opened',
        message: 'A new relief camp has been established at St. Mary\'s High School, Ernakulam. Facilities include food, medical aid, and temporary shelter. All flood-affected people are welcome.',
        severity: 'medium',
        location: {
          address: 'Ernakulam, Kerala',
          lat: 9.9312,
          lng: 76.2673
        },
        createdBy: admin._id,
        active: true
      },
      {
        title: '✅ Rescue Operations Successful',
        message: 'Navy and NDRF teams have successfully rescued 2000+ people from flooded areas in Alappuzha district. Rescue operations continue in remote areas.',
        severity: 'low',
        location: {
          address: 'Alappuzha, Kerala',
          lat: 9.4981,
          lng: 76.3388
        },
        createdBy: admin._id,
        active: true
      }
    ]);
    console.log('✅ Alerts created');

    console.log('\n🎉 Sample disaster scenario data seeded successfully!\n');
    console.log('📝 Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin:      admin@reliefconnect.com / admin123');
    console.log('Volunteer:  rajesh@example.com / volunteer123');
    console.log('NGO:        redcross@example.com / ngo123');
    console.log('Donor:      suresh@example.com / donor123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

connectDB().then(seedData);
