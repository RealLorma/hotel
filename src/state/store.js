import { defineStore } from "pinia";
import { ref } from "vue";
import Room from "../classes/Room";

export const hotelState = defineStore('hotelState', () => {
    rooms.push(new Room(101, "egyágyas", 1, 1000));
    rooms.push(new Room(102, "egyágyas", 1, 1000))
    rooms.push(new Room(103, "kétágyas", 1, 2000))
    rooms.push(new Room(104, "lakosztály", 1, 5000))
    rooms.push(new Room(201, "egyágyas", 1, 2000))
    rooms.push(new Room(202, "kétágyas", 1, 4000))
    rooms.push(new Room(203, "kétágyas", 1, 4000))
    rooms.push(new Room(204, "lakosztály", 1, 10000))


    const rooms = ref([]);
    const reservations = ref([]);

    function getRoom(id) {
        return rooms.value[id];
    }

    function addRoom(Room) {
        rooms.value.push(Room);
    }

    function getRooms() {
        return rooms.value;
    }

    function getReservations() {
        return reservations.value;
    }

    function getReservationById(id) {
        for (let i = 0; i < getReservations().length; i++) {
            const r = getReservations()[i];
            if (r.getId() == id) {
                return r;
            }
        }
        return null;
    }

    function addReservation(reservation) {
        reservations.value.push(reservation)
    }

    function updateReservationById(id, newRes) {
        for (let i = 0; i < getReservations().length; i++) {
            const r = getReservations()[i];
            if (r.getId() == id) {
                reservations.value[i] = newRes;
            }
        }
    }

    function removeReservationById(id) {
        for (let i = 0; i < reservations.value.length; i++) {
            const r = reservations.value[i]
            if (r.getId() == id) {
                reservations.value.splice(i, 1)
            }
        }
    }

    return { getRoom, getRooms, addRoom, getReservationById, getReservations, addReservation, updateReservationById, removeReservationById }
})