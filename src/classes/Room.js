export default class Room {
    #number;
    #typeOfRoom;
    #reserved
    #arriveDate;
    #leaveDate;


    constructor(number, typeOfRoom, reserved, arriveDate, leaveDate) {
        this.setNumber(number)
        this.setTypeOfRoom(typeOfRoom)
        this.setReserved(reserved)
        this.setArriveDate(arriveDate)
        this.setLeaveDate(leaveDate)

        this.getNumber = this.getNumber.bind(this)
        this.getTypeOfRoom = this.getTypeOfRoom.bind(this)
        this.isReserved = this.isReserved.bind(this)
        this.getArriveDate = this.getArriveDate.bind(this)
        this.getLeaveDate = this.getLeaveDate.bind(this)

        this.setNumber = this.setNumbsetTypeOfRoomer.bind(this)
        this.setTypeOfRoom = this.getNumber.bind(this)
        this.setReserved = this.setReserved.bind(this)
        this.setArriveDate = this.setArriveDate.bind(this)
        this.setLeaveDate = this.setLeaveDate.bind(this)
    }

    getNumber() {
        return this.#number;
    }

    getTypeOfRoom() {
        return this.#typeOfRoom
    }

    isReserved(){
        return this.#reserved
    }

    getArriveDate(){
        return this.#arriveDate;
    }

    getLeaveDate(){
        return this.#leaveDate;
    }

    setNumber(number){
        this.#number = number; 
    }

    setTypeOfRoom(typeOfRoom){
        this.#typeOfRoom = typeOfRoom;
    }

    setReserved(reserved){
        this.#reserved = reserved; 
    }

    setArriveDate(arriveDate){
        this.#arriveDate = arriveDate; 
    }

    setLeaveDate(leaveDate){
        this.#leaveDate = leaveDate; 
    }



}