import { PrismaClient,FacilityType } from "@prisma/client";

const prisma= new PrismaClient();

async function main() {
    console.log("🌱 Seeding database...");
    await prisma.hotel.createMany({
        data:[
            {
                name:"Blue Origin Fams",
                description:"Minimal techno is a minimalist subgenre of techno music. It is characterized by a stripped-down aesthetic that exploits the use of repetition and understated development. Minimal techno is thought to have been originally developed in the early 1990s by Detroit-based producers Robert Hood and Daniel Bell.Such trends saw the demise of the soul-infused techno that typified the original Detroit sound. Robert Hood has noted that he and Daniel Bell both realized something was missing from techno in the post-rave era.",
                address: "Galle, Srilanka",
                costpernight: "50",
                registrationNo: "434324",
                imagesSrc:["https://i.ibb.co/PzTZ2szR/pic.jpg"],
            },
            {
                name:"Ocean Land",
                description:"Minimal techno is a minimalist subgenre of techno music. It is characterized by a stripped-down aesthetic that exploits the use of repetition and understated development. Minimal techno is thought to have been originally developed in the early 1990s by Detroit-based producers Robert Hood and Daniel Bell.Such trends saw the demise of the soul-infused techno that typified the original Detroit sound. Robert Hood has noted that he and Daniel Bell both realized something was missing from techno in the post-rave era.",
                address: "Trincomalee, Sri Lanka",
                costpernight: "22",
                registrationNo: "232124",
                imagesSrc:["https://i.ibb.co/xS1Kx9Y8/featured.jpg"]
            },
            {
                name:"Stark House",
                description:"Minimal techno is a minimalist subgenre of techno music. It is characterized by a stripped-down aesthetic that exploits the use of repetition and understated development. Minimal techno is thought to have been originally developed in the early 1990s by Detroit-based producers Robert Hood and Daniel Bell.Such trends saw the demise of the soul-infused techno that typified the original Detroit sound. Robert Hood has noted that he and Daniel Bell both realized something was missing from techno in the post-rave era.",
                address: "Dehiwala, Sri Lanka",
                costpernight: "35",
                registrationNo: "123232",
                imagesSrc:["https://i.ibb.co/vvznhQh7/pic-1.jpg"]
            },
            {
                name:"Vinna Vill",
                description:"Minimal techno is a minimalist subgenre of techno music. It is characterized by a stripped-down aesthetic that exploits the use of repetition and understated development. Minimal techno is thought to have been originally developed in the early 1990s by Detroit-based producers Robert Hood and Daniel Bell.Such trends saw the demise of the soul-infused techno that typified the original Detroit sound. Robert Hood has noted that he and Daniel Bell both realized something was missing from techno in the post-rave era.",
                address: "Beruwala, Sri Lanka",
                costpernight: "35",
                registrationNo: "585842",
                imagesSrc:["https://i.ibb.co/twxZ17Jt/featured-1.jpg"]
            },
            {
                name:"Bobox",
                description:"Minimal techno is a minimalist subgenre of techno music. It is characterized by a stripped-down aesthetic that exploits the use of repetition and understated development. Minimal techno is thought to have been originally developed in the early 1990s by Detroit-based producers Robert Hood and Daniel Bell.Such trends saw the demise of the soul-infused techno that typified the original Detroit sound. Robert Hood has noted that he and Daniel Bell both realized something was missing from techno in the post-rave era.",
                address: "Kandy, Sri Lanka",
                costpernight: "100",
                registrationNo: "434343",
                imagesSrc:["https://i.ibb.co/k2BQs5cP/featured-2.jpg"]
            }
        ]
    })
    console.log("🌱 Hotels seeded");
}
main()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
