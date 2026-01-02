import {z} from "zod";
 

export const signupSchema = z.object({
  name: z.string().min(5, "Name must be at least 5 chars"),
  email: z.string().email("Email not valid"),
  username: z.string().min(3, "Username must be at least 3 chars"),
  password: z.string().min(8, "Password must be at least 8 chars"),
  country: z.string().min(2,"Country required"),
  nic: z.string().min(5, "NIC number must be greater than 5 chars"),
  phoneNumber: z.string().min(4, "Phone number must be at least 5 chars"),
});

export const bookingSchema = z.object({
  startDate: z.string().min(1,"Date is required"),
  endDate: z.string().min(1,"End Date is required"),
  price: z.string().min(1, "Price cannot be empty."),
  userId: z.string().min(1, "User is required"),
  hotelId: z.string().min(1, "Hotel is required"),
})

export type BookingFormValues = z.infer<typeof bookingSchema>;

export const hotelSchema = z.object({
  name : z.string().min(2,"Name too short"),
  description: z.string().min(150,"Description too short"),
  address: z.string(),
  costpernight: z.string(),
  registrationNo: z.string().min(5),
  imagesSrc: z.array(z.string().url("Invalid Image url")).min(1, "At least one image is required").max(3, "Maximum 3 images are allowed")
})
