import connectDB from '@/lib/mongodb';
import User from '@/models/User';

async function createAdminUser() {
  try {
    await connectDB();
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@ecothreads.com' });
    
    if (existingAdmin) {
      console.log('✅ Admin user already exists:', existingAdmin.email);
      return;
    }
    
    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@ecothreads.com',
      password: 'admin123', // This will be hashed automatically
      role: 'ADMIN'
    });
    
    await adminUser.save();
    
    console.log('✅ Admin user created successfully!');
    console.log('📧 Email: admin@ecothreads.com');
    console.log('🔑 Password: admin123');
    console.log('👑 Role: ADMIN');
    
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    process.exit(0);
  }
}

createAdminUser();
