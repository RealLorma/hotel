import { createPinia, defineStore } from "pinia";
import { ref } from "vue";
import Room from "../classes/Room";

export const hotelState = defineStore('hotelstate', ()=>{
    const rooms = ref([]);
    const reservations = ref([]);

    function addRoom(r){
        rooms.value.push(r)
    }

    function getRoom(roomNumber){
        for (let i = 0; i < rooms.value.length; i++) {
            const r = rooms.value[i]
            if (r.getNumber() == roomNumber){
                return r;
            }
        }
        return null;
    }

    function getRooms(){
        return rooms.value;
    }

    function addReservation(r){
        reservations.value.push(r);
    }

    function getReservation(id){
        for (let i = 0; i < reservations.value.length; i++) {
            const r = reservations.value[i]
            if (r.getId() == id){
                return r;
            }
        }
        return null;
    }

    function updateReservation(id, newReservation){
        for (let i = 0; i < reservations.value.length; i++) {
            const r = reservations.value[i]
            if (r.getId() == id){
                r = newReservation;
            }
        }
    }

    function removeReservation(id){
        for (let i = 0; i < reservations.value.length; i++) {
            const r = reservations.value[i]
            if (r.getId() == id){
                reservations.value.splice(id, 1)
            }
        }
    }
    function getNewId(){
        return "id" + Math.random().toString(16).slice(2)
    }

    function getReservations(){
        return reservations.value;
    }

    return {getReservations,getNewId,addRoom ,getRoom, getRooms, addReservation, getReservation, updateReservation, removeReservation}
})