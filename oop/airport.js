import { Fligth } from "./flight.js"
import { list_of_fligth } from "../db/db_Airport.js"
import { RegularPassenger } from "./regular_passeger.js"
import { list_of_regular_passenger } from "../db/db_regular_passengers.js"
import { StudentPassenger } from "./student_passenger.js"
import {list_of_student_passenger} from  "../db/db_student_passengers.js"
import { RegularTicket } from "./regular_ticket.js"

class Airport{
    constructor(){
        this.fligth1=new Fligth("a15","wizz",537,100,90,10,[])
        this.fligth2=new Fligth("b27","lupfthanza",934,200,180,20,[])
        this.fligth3=new Fligth("h13","elal",368,300,270,30,[])
    }
    addnew3Fligths(){
        const newFligths=[this.fligth1,this.fligth2,this.fligth3]
        list_of_fligth.push(this.fligth1)
        list_of_fligth.push(this.fligth2)
        list_of_fligth.push(this.fligth3)
        return newFligths
    }
    addNewRegularPassengerInAirport(name,IDnumber,amount_of_money,knows_an_airport_employee){
        this.newRegularPassenger=new RegularPassenger(name,IDnumber,amount_of_money,knows_an_airport_employee)
        list_of_regular_passenger.push(this.newRegularPassenger)
        return this.newRegularPassenger
    }
    addNewStudentPassengerInAirport(name,IDnumber,amount_of_money,school_or_university_name){
        this.newStudentPassenger=new StudentPassenger(name,IDnumber,amount_of_money,school_or_university_name)
        list_of_student_passenger.push(this.newStudentPassenger)
        return this.newStudentPassenger
    }
    buyRegularTicketForStudent(number_fligth,my_details,random_ticket_number,price,owner_name){
        let price_of_student=price/100*90
        this.number_fligth=number_fligth
        if(this.number_fligth.tickets_list.length<this.number_fligth.regular_ticket_price&&
            my_details.amount_of_money>price){
        this.buy_regular_ticket=new RegularTicket(random_ticket_number,price,owner_name)
        this.number_fligth.tickets_list.push(this.buy_regular_ticket)
        this.number_fligth.maximum_number_of_passengers-=1
        for(let i=0;i<list_of_student_passenger.length;i++){
            if(list_of_student_passenger[i].name===owner_name){
                list_of_student_passenger[i].amount_of_money-=price_of_student
                
            }
        }
    }else{
            console.log("The flight is full\ There is not enough money.")
        }
        return list_of_fligth,list_of_student_passenger
    }
    buyRegularTicketForRegularPassenger(number_fligth,my_details,random_ticket_number,price,owner_name){
        let price_of_student=price/100*90
        this.number_fligth=number_fligth
        if(this.number_fligth.tickets_list.length<this.number_fligth.regular_ticket_price&&
            my_details.amount_of_money>price){
        this.buy_regular_ticket=new RegularTicket(random_ticket_number,price,owner_name)
        this.number_fligth.tickets_list.push(this.buy_regular_ticket)
        this.number_fligth.maximum_number_of_passengers-=1
        for(let i=0;i<list_of_student_passenger.length;i++){
            if(list_of_student_passenger[i].name===owner_name){
                list_of_student_passenger[i].amount_of_money-=price_of_student
                
            }
        }
    }else{
            console.log("The flight is full\ There is not enough money.")
        }
        return list_of_fligth,list_of_student_passenger
    }
    buyRegularTicketForStudent(number_fligth,my_details,random_ticket_number,price,owner_name){
        let price_of_student=price/100*90
        this.number_fligth=number_fligth
        if(this.number_fligth.tickets_list.length<this.number_fligth.regular_ticket_price&&
            my_details.amount_of_money>price){
        this.buy_regular_ticket=new RegularTicket(random_ticket_number,price,owner_name)
        this.number_fligth.tickets_list.push(this.buy_regular_ticket)
        this.number_fligth.maximum_number_of_passengers-=1
        for(let i=0;i<list_of_student_passenger.length;i++){
            if(list_of_student_passenger[i].name===owner_name){
                list_of_student_passenger[i].amount_of_money-=price_of_student
                
            }
        }
    }else{
            console.log("The flight is full\ There is not enough money.")
        }
        return list_of_fligth,list_of_student_passenger
    }
    buyRegularTicketForStudent(number_fligth,my_details,random_ticket_number,price,owner_name){
        let price_of_student=price/100*90
        this.number_fligth=number_fligth
        if(this.number_fligth.tickets_list.length<this.number_fligth.regular_ticket_price&&
            my_details.amount_of_money>price){
        this.buy_regular_ticket=new RegularTicket(random_ticket_number,price,owner_name)
        this.number_fligth.tickets_list.push(this.buy_regular_ticket)
        this.number_fligth.maximum_number_of_passengers-=1
        for(let i=0;i<list_of_student_passenger.length;i++){
            if(list_of_student_passenger[i].name===owner_name){
                list_of_student_passenger[i].amount_of_money-=price_of_student
                
            }
        }
    }else{
            console.log("The flight is full\ There is not enough money.")
        }
        return list_of_fligth,list_of_student_passenger
    }
    
    
}
const m=new Airport()
// console.log(list_of_student_passenger)
// // m.buyRegularTicketForStudent(list_of_fligth[0],list_of_student_passenger[0],"ppp",4000,"pppooo")
// // m.buyRegularTicketForStudent(list_of_fligth[0],list_of_student_passenger[0],"ppp",2500,"pppooo")
// // m.buyRegularTicketForStudent(list_of_fligth[0],list_of_student_passenger[0],"ppp",3000,"pppooo")
// // m.buyRegularTicketForStudent(list_of_fligth[1],list_of_student_passenger[0],"ppp",4000,"pppooo")
// // m.buyRegularTicketForStudent(list_of_fligth[1],list_of_student_passenger[0],"ppp",2500,"pppooo")
// // m.buyRegularTicketForStudent(list_of_fligth[2],list_of_student_passenger[0],"ppp",3000,"pppooo")
// // m.buyRegularTicketForStudent(list_of_fligth[2],list_of_student_passenger[0],"ppp",4000,"pppooo")
// console.log(list_of_student_passenger)
// m.buyRegularTicketForStudent(list_of_fligth[2],list_of_student_passenger[0],"ppp",2500,"itai")
// console.log(list_of_fligth)
// console.log(list_of_student_passenger)