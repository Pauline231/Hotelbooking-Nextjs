import { FacilityNameType } from "../types/hotel"


export const hotels=[
    {
        name: "Blue Origin Fams",
        location: "Galle, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/r2zNv2pB/Blue-origin-farms.jpg",
    },
    {
        name: "Oceans Land",
        location: "Trincomalee, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    {
        name: "Vinna Vills",
        location: "Beruwala, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    {
        name: "Stark House",
        location: "Dehiwala, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    {
        name: "Bobox",
        location: "Kandy, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    {
        name: "Shangri-La",
        location: "Colombo, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    {
        name: "Top View",
        location: "Hikkaduwe, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    {
        name: "Green Villa",
        location: "Kandy, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    {
        name: "Wodden Pit",
        location: "Ambalangode, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
     {
        name: "Boutiqe",
        location: "Kandy, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
     {
        name: "Modern",
        location: "Nuwereliya, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
     {
        name: "Silver Rain",
        location: "Dehiwala, Sri  Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
     {
        name: "Cashville",
        location: "Ampara, Sri Lanka",
        costPerNight: "$50",
        imgUrl:"https://i.ibb.co/chtDrVm0/pic-1.jpg",
    },
    
    
]


export const facilities =[
    {   
        quantity:"1",
        name:"bedroom",
        img:"/images/facility/bedroom.svg",
        unit:"bedroom",
        facilitytype: FacilityNameType.Bedroom
    },
    {
        quantity:"1",
        name:"living room",
        img:"/images/facility/livingroom.svg",
        unit:"living room",
        facilitytype: FacilityNameType.LivingRoom
    },
    {
        quantity:"1",
        name:"bathroom",
        img:"/images/facility/bathroom.svg",
        unit:"bathroom",
        facilitytype: FacilityNameType.Bathroom
    },
    {
        quantity:"1",
        name:"dining room",
        img:"/images/facility/diningroom.svg",
        unit:"dining room",
        facilitytype: FacilityNameType.DiningRoom
    },
    {
        quantity:"10",
        name:"wifi",
        img:"/images/facility/wifi.svg",
        unit:"mbp/s",
        facilitytype: FacilityNameType.Wifi
    },
    {
        quantity:"7",
        name:"Ac",
        img:"/images/facility/ac.svg",
        unit:"unit ready",
        facilitytype: FacilityNameType.AC
    },
    {
        quantity:"1",
        name:"refirgerator",
        img:"/images/facility/refrigerator.svg",
        unit:"refrigerator",
        facilitytype: FacilityNameType.Refrigerator
    },
    {
        quantity:"2",
        name:"TV",
        img:"/images/facility/tv.svg",
        unit:"television",
        facilitytype: FacilityNameType.Television
    },
    
]


export const lines =[
    {
        title: '<br>hello</br> pawan tamang'
    },
    {
        title: "hehheh"
    }

]

export const FACILITY_ICON_MAP: Record<FacilityNameType, string> = {
  Bedroom: "/images/facility/bedroom.svg",
  LivingRoom: "/images/facility/livingroom.svg",
  Bathroom: "/images/facility/bathroom.svg",
  DiningRoom: "/images/facility/diningroom.svg",
  Wifi: "/images/facility/wifi.svg",
  AC: "/images/facility/ac.svg",
  Refrigerator: "/iimages/facility/ridge.svg",
  Television: "/images/facility/tv.svg",
};
