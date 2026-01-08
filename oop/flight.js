class Fligth{
    constructor(fligth_name,airline,fligth_number,maximum_number_of_passengers,regular_ticket_price,VIP_ticket_price,tickets_list=[]){
        this.fligth_name=fligth_name
        this.airline=airline
        this.fligth_number=fligth_number
        this.maximum_number_of_passengers=maximum_number_of_passengers
        this.regular_ticket_price=regular_ticket_price
        this.VIP_ticket_price=VIP_ticket_price
        this.tickets_list=tickets_list
    }

}

export{Fligth}