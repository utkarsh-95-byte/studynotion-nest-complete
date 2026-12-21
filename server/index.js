// Importing necessary modules and packages
const express = require("express");
const app = express();
const userRoutes = require("./routes/user");
const profileRoutes = require("./routes/profile");
const courseRoutes = require("./routes/Course");
const paymentRoutes = require("./routes/Payments");
const contactUsRoute = require("./routes/Contact");
const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { cloudinaryConnect } = require("./config/cloudinary");
const fileUpload = require("express-fileupload");
const dotenv = require("dotenv");


dotenv.config();
if (Buffer.byteLength(process.env.JWT_SECRET ?? "") < 32) {
  throw new Error("JWT_SECRET must contain at least 32 bytes of signing material");
}
app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000" }));
// Setting up port number
const PORT = process.env.PORT || 4000;


 
// Middlewares
app.use(express.json());
app.use(cookieParser());
// app.use(
// 	cors({
// 		origin:["http://localhost:3000"],
// 		credentials: true,
// 		methods:["GET","POST","UPDATE","DELETE","PUT"]
// 	})
// );


app.use(
	fileUpload({
		useTempFiles: true,
		tempFileDir: "/tmp/",
	})
);

// Connecting to cloudinary
cloudinaryConnect();

// Setting up routes
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);    
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/reach", contactUsRoute);

// Testing the server
app.get("/", (req, res) => {
	return res.json({
		success: true,
		message: `Your server is up and running on ${PORT} `,
	});
});

// Bind only after the database connection succeeds.
async function start() {
  await database.connect();
  app.listen(PORT, "127.0.0.1", () => {
    console.log("Express is listening on loopback at port " + PORT);
  });
}

start().catch(() => {
  console.error("Express startup failed. Check the local database and environment configuration.");
  process.exitCode = 1;
});
