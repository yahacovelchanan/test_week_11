class VIPticket{
    constructor(ticket_number,price,owner_name,benefits_list=["free_alcohol","free_food","hot_towels"]){
        this.ticket_number=ticket_number
        this.price=price
        this.owner_name=owner_name
        this.benefits_list=benefits_list
    }
}


export {VIPticket}