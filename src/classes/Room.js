export default class Room {
    #number;
    #typeOfRoom;
    #capacity;
    #price;


    constructor(number, typeOfRoom, capacity, price) {
        this.setNumber(number)
        this.setTypeOfRoom(typeOfRoom)
        this.setCapacity(capacity)
        this.setPrice(price)

        
        this.getNumber = this.getNumber.bind(this)
        this.getTypeOfRoom = this.getTypeOfRoom.bind(this)
        this.getCapacity = this.getCapacity.bind(this)
        this.getPrice = this.getPrice.bind(this)


        this.setNumber = this.setNumbsetTypeOfRoomer.bind(this)
        this.setTypeOfRoom = this.getNumber.bind(this)
        this.setCapacity = this.setCapacity.bind(this)
        this.setPrice = this.setPrice.bind(this)

    }

    getNumber() {
        return this.#number;
    }

    getTypeOfRoom() {
        return this.#typeOfRoom
    }

    getCapacity() {
        return this.#capacity
    }

    getPrice() {
        return this.#price
    }


    setNumber(number) {
        this.#number = number;
    }

    setTypeOfRoom(typeOfRoom) {
        this.#typeOfRoom = typeOfRoom;
    }

    setCapacity(capacity) {
        this.#capacity = capacity
    }

    setPrice(price) {
        this.#price = price
    }





}