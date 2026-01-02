


export enum FacilityNameType {
   Bedroom="Bedroom",
  LivingRoom="LivingRoom",
  Bathroom="Bathroom",
  DiningRoom="DiningRoom",
  Wifi="Wifi",
  AC="AC",
  Refrigerator="Refrigerator",
  Television="Television"
}

export const facilityType= [{name:'Bedroom'}, {name:'LivingRoom'},{name:'Bathroom'},{name:'DiningRoom'},{name:'Wifi'},{name:'AC'},{name:'Refrigerator'},{name:'Television'}]

export type booking ={
    id: string,
    userId: string,
    hotelId: string,
    user:User,
    hotel: Hotel,
    price: string,
    startDate: Date,
    endDate: Date
}

export interface Hotel {
    id: string,
    name: string,
    description: string,
    address: string,
    costpernight: string,
    registrationNo: string,
    imagesSrc: string[],
    facilities?: Facility[],

}

export interface User {
    id:string,
    name:string,
    email: string,
    username: string,
    role:string,
    password: string|null,
    phoneNumber:string|null,
    country: string,
    nic: string,
    bookings?: booking[]
}

export interface Facility {
    id: string,
    type: FacilityNameType,
    Quantity: string,
    hotelId: string
}