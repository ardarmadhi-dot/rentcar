const car=(n,m,img)=>({n,m,hp:'',price:'',img});
const BASE={name:'RENT ALBANIA CARS',logo:'logo.jpg',theme:'dark',slogan:'Makina me qira · Aeroporti Nënë Tereza',offers:'Dorëzim dhe marrje në aeroport\nShërbim 24/7\nRezervime në DM ose WhatsApp',tel1:'0693199990',tel2:'0686666907',insta:'rental_cars__albania',location:'Aeroporti Nënë Tereza, Rinas',extraTitle:'',extraText:'',
cars:[car('Audi A7 2015','3.0 naftë · automatik','a7.jpg'),car('VW Golf 7 2015','2.0 TDI','golf7.jpg'),car('VW Golf 6 2012','2.0 naftë · automatik','golf6.jpg'),car('VW Jetta 2016','2.0 naftë · automatik','jetta.jpg'),car('VW Passat','TDI','passat.jpg')]};
const $=i=>document.getElementById(i);
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
