import Room from "../models/roomModel";

export const creatUser = async (req, res) => {
  const { username, email, password, avatar } = req.body;

  try {
    // Create user
    const newRoom = await Room.create({
      username,
      email,
    });

    // Response (exclude password)
    const userResponse = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      avatar: newUser.profile?.avatar,
      createdAt: newUser.createdAt,
      updatedAt: newUser.updatedAt,
    };

    res.status(201).json({
      message: "User registered successfully",
      data: userResponse,
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
