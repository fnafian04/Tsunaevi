import dummyData from "../../dummy_data.json";
import { supabase } from "./supabase";

const dummyUser = {
  email: "nafi@gmail.com",
  password: "nafi12345",
  full_name: "Nafi",
};

export const seedDatabase = async () => {
  try {
    console.log("🌱 Starting database seeding...");

    // 1. Check if spots already exist (to avoid duplicates)
    const { data: existingSpots, error: checkError } = await supabase.from("spots").select("id").limit(1);

    if (checkError) {
      console.error("Error checking spots:", checkError);
      return { success: false, message: "Error checking existing spots" };
    }

    // If spots already exist, skip insertion
    if (existingSpots && existingSpots.length > 0) {
      console.log("✅ Spots already exist in database, skipping insertion");
      return { success: true, message: "Database already seeded" };
    }

    // 2. Insert dummy spots dari dummy_data.json (hanya 5 pertama)
    console.log("Inserting spots from dummy_data.json...");
    const spotsToInsert = dummyData.slice(0, 5).map((spot) => ({
      ...spot,
      createdAt: new Date().toISOString(),
    }));
    const { data: insertedSpots, error: insertError } = await supabase
      .from("spots")
      .insert(spotsToInsert)
      .select();

    if (insertError) {
      console.error("Error inserting spots:", insertError);
      return { success: false, message: "Error inserting spots: " + insertError.message };
    }

    console.log(`✅ Successfully inserted ${insertedSpots?.length || 0} spots from dummy_data.json`);

    // 3. Create dummy user
    console.log("Creating dummy user...");
    const {
      data: { user },
      error: signUpError,
    } = await supabase.auth.signUp({
      email: dummyUser.email,
      password: dummyUser.password,
      options: {
        data: {
          full_name: dummyUser.full_name,
        },
      },
    });

    if (signUpError) {
      // Ignore "User already registered" error - it's fine if user already exists
      if (signUpError.message.includes("already registered")) {
        console.log("✅ User already exists, skipping creation");
      } else {
        console.error("Error creating user:", signUpError);
        return { success: false, message: "Error creating user: " + signUpError.message };
      }
    } else {
      console.log(`✅ Successfully created user: ${user?.email}`);
    }

    return {
      success: true,
      message: `Database seeded successfully! ${insertedSpots?.length || 0} spots added. User: nafi@gmail.com / nafi12345`,
    };
  } catch (error) {
    console.error("❌ Seeding error:", error);
    return { success: false, message: "Seeding failed: " + error.message };
  }
};
