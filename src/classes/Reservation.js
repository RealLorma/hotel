export default class Reservation {
    #id;
    #name;
    #roomNumber
    #arriveDate;
    #leaveDate;
    #numberOfGuests


    constructor(id, name, roomNumber, arriveDate, leaveDate, numberOfGuests) {
        this.setId(id)
        this.setName(name)
        this.setRoomNumber(roomNumber)
        this.setArriveDate(arriveDate)
        this.setLeaveDate(leaveDate)
        this.setNumberOfGuests(numberOfGuests)


        this.setId = this.setId.bind(this)
        this.setName = this.setName.bind(this)
        this.setRoomNumber = this.setRoomNumber.bind(this)
        this.setArriveDate = this.setArriveDate.bind(this)
        this.setLeaveDate = this.setLeaveDate.bind(this)
        this.setNumberOfGuests = this.setNumberOfGuests.bind(this)

        this.getId = this.getId.bind(this)
        this.getName = this.getName.bind(this)
        this.getRoomNumber = this.getRoomNumber.bind(this)
        this.getArriveDate = this.getArriveDate.bind(this)
        this.getLeaveDate = this.getLeaveDate.bind(this)
        this.getNumberOfGuests = this.getNumberOfGuests.bind(this)


    }

    getId() {
        return this.#id;
    }

    getName() {
        return this.#name
    }

    getRoomNumber() {
        return this.#roomNumber
    }

    getArriveDate() {
        return this.#arriveDate;
    }

    getLeaveDate() {
        return this.#leaveDate;
    }

    getNumberOfGuests() {
        return this.#numberOfGuests
    }


    setId(id) {
        this.#id = id;
    }
    setName(name) {
        this.#name = name
    }

    setRoomNumber(roomNumber) {
        this.#roomNumber = roomNumber;
    }

    setArriveDate(arriveDate) {
        this.#arriveDate = arriveDate;
    }

    setLeaveDate(leaveDate) {
        this.#leaveDate = leaveDate;
    }

    setNumberOfGuests(numberOfGuests) {
        this.#numberOfGuests = numberOfGuests
    }



}