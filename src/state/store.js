import { defineStore } from "pinia";
import { ref } from "vue";
import Room from "../classes/Room";

export const hotelState = defineStore('hotelState', () => {
    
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