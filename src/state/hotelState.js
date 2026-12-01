import { defineStore } from "pinia";
import { ref } from "vue";

export const hotelState = defineStore('hotelstate', () => {
    const rooms = ref([]);
    const reservations = ref([]);

    function addRoom(room) {
        if (!rooms.value.some(existing => existing.getNumber() == room.getNumber())) {
            rooms.value.push(room);
        }
    }

    function getRoom(roomNumber) {
        return rooms.value.find(room => room.getNumber() == roomNumber) || null;
    }

    function getRooms() {
        return rooms.value;
    }

    function addReservation(reservation) {
        reservations.value.push(reservation);
    }

    function getReservation(id) {
        return reservations.value.find(reservation => reservation.getId() == id) || null;
    }

    function updateReservation(id, newReservation) {
        const index = reservations.value.findIndex(reservation => reservation.getId() == id);
        if (index !== -1) {
            reservations.value[index] = newReservation;
            return true;
        }
        return false;
    }

    function removeReservation(id) {
        const index = reservations.value.findIndex(reservation => reservation.getId() == id);
        if (index !== -1) {
            reservations.value.splice(index, 1);
            return true;
        }
        return false;
    }

    function getNewId() {
        return "id" + Math.random().toString(16).slice(2);
    }

    function getReservations() {
        return reservations.value;
    }

    function isRoomAvailable(roomNumber, arriveDate, leaveDate, excludedReservationId = null) {
        if (!arriveDate || !leaveDate || arriveDate >= leaveDate) return false;

        return !reservations.value.some(reservation =>
            reservation.getId() != excludedReservationId &&
            reservation.getRoomNumber() == roomNumber &&
            arriveDate < reservation.getLeaveDate() &&
            leaveDate > reservation.getArriveDate()
        );
    }

    return {
        getReservations,
        getNewId,
        addRoom,
        getRoom,
        getRooms,
        addReservation,
        getReservation,
        updateReservation,
        removeReservation,
        isRoomAvailable
    };
});