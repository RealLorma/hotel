<script setup>
import { ref, computed } from 'vue';
import { hotelState } from '../state/hotelState';
import Reservation from '../classes/Reservation';

const state = hotelState();
const name = ref("");
const roomNumber = ref("");
const numberOfGuests = ref("");
const arriveDate = ref("");
const leaveDate = ref("");
const message = ref("");
const messageType = ref("");

const selectedRoom = computed(() => state.getRoom(roomNumber.value));

const addRes = () => {
    message.value = "";

    if (!name.value.trim() || !roomNumber.value || !numberOfGuests.value || !arriveDate.value || !leaveDate.value) {
        showMessage("Minden mező kitöltése kötelező!", "error");
        return;
    }

    if (arriveDate.value >= leaveDate.value) {
        showMessage("A távozás dátuma későbbi kell legyen az érkezésnél!", "error");
        return;
    }

    if (Number(numberOfGuests.value) < 1) {
        showMessage("A vendégek száma legalább 1 fő!", "error");
        return;
    }

    const room = state.getRoom(roomNumber.value);
    if (!room || Number(numberOfGuests.value) > room.getCapacity()) {
        showMessage(`Ez a szoba legfeljebb ${room?.getCapacity() || 0} vendéget fogadhat!`, "error");
        return;
    }

    if (!state.isRoomAvailable(roomNumber.value, arriveDate.value, leaveDate.value)) {
        showMessage("A szoba már foglalt a választott időszakban!", "error");
        return;
    }

    const reservation = new Reservation(
        state.getNewId(),
        name.value.trim(),
        roomNumber.value,
        arriveDate.value,
        leaveDate.value,
        Number(numberOfGuests.value)
    );

    state.addReservation(reservation);
    name.value = "";
    roomNumber.value = "";
    numberOfGuests.value = "";
    arriveDate.value = "";
    leaveDate.value = "";
    showMessage("A foglalás sikeresen rögzítve!", "success");
};

const showMessage = (text, type) => {
    message.value = text;
    messageType.value = type;
};
</script>

<template>
    <section id="uj-foglalas-section">
        <div class="booking-container">
            <section class="intro">
                <div class="eyebrow">FOGLALÁSKEZELÉS</div>
                <h1>Érkezéstől a távozásig,<br>egyszerűen.</h1>
                <p class="intro-description">A rendszer automatikusan ellenőrzi a dátumokat, a szoba kapacitását és az esetleges ütközéseket.</p>
                <ul class="benefits">
                    <li><span class="check">✓</span>Azonnali elérhetőség-ellenőrzés</li>
                    <li><span class="check">✓</span>Biztonságos módosítás</li>
                    <li><span class="check">✓</span>Egyértelmű visszajelzések</li>
                </ul>
            </section>
            <section class="booking-card">
                <header class="form-header">
                    <div class="eyebrow">GYORS ÜGYINTÉZÉS</div>
                    <h2>Új foglalás</h2>
                    <p>Minden mező kitöltése kötelező.</p>
                </header>
                <form @submit.prevent="addRes">
                    <div class="form-group">
                        <label for="guestName">Vendég neve</label>
                        <div class="input-with-icon"><span class="input-icon">♙</span><input type="text" id="guestName" placeholder="pl. Kiss Júlia" v-model="name" required></div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="room">Szoba</label>
                            <select id="room" v-model="roomNumber" required>
                                <option value="">Válasszon szobát</option>
                                <option v-for="room in state.getRooms()" :key="room.getNumber()" :value="room.getNumber()">{{ room.getNumber() }} — {{ room.getTypeOfRoom() }}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="guests">Vendégek</label>
                            <input type="number" id="guests" min="1" :max="selectedRoom?.getCapacity() || undefined" v-model="numberOfGuests" required>
                        </div>
                    </div>
                    <div class="form-row equal">
                        <div class="form-group"><label for="arrival">Érkezés</label><input type="date" id="arrival" v-model="arriveDate" required></div>
                        <div class="form-group"><label for="departure">Távozás</label><input type="date" id="departure" v-model="leaveDate" required></div>
                    </div>
                    <p v-if="message" class="form-message" :class="messageType">{{ message }}</p>
                    <button type="submit" class="submit-button">✓ Foglalás rögzítése</button>
                </form>
            </section>
        </div>
    </section>
</template>

<style scoped>
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: Arial, sans-serif;
    background: #ffffff;
    color: #193a33;
    padding: 12px;
}

.booking-container {
    width: 100%;
    min-height: 390px;
    background: #f6f4ed;
    border-radius: 18px;
    padding: 36px 20px;
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: 35px;
    align-items: center;
}

.intro {
    align-self: start;
    padding-top: 2px;
}

.eyebrow {
    font-size: 9px;
    letter-spacing: 1.5px;
    color: #c17d24;
    font-weight: bold;
    margin-bottom: 15px;
}

.intro h1 {
    font-family: Georgia, serif;
    font-size: 27px;
    line-height: 1.15;
    font-weight: normal;
    color: #193a33;
    margin-bottom: 7px;
    max-width: 400px;
}

.intro-description {
    font-size: 11px;
    line-height: 1.6;
    color: #758078;
    max-width: 390px;
    margin-bottom: 20px;
}

.benefits {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 11px;
}

.benefits li {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 11px;
    color: #25463d;
}

.check {
    width: 16px;
    height: 16px;
    background: #206151;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    flex-shrink: 0;
}

.booking-card {
    background: #ffffff;
    border: 1px solid #e4e9e5;
    border-radius: 13px;
    padding: 17px 15px 15px;
    box-shadow: 0 12px 30px rgba(32, 57, 47, 0.06);
    width: 100%;
}

.form-header {
    margin-bottom: 20px;
}

.form-header .eyebrow {
    margin-bottom: 5px;
}

.form-header h2 {
    font-family: Georgia, serif;
    font-size: 21px;
    font-weight: normal;
    color: #193a33;
    margin-bottom: 3px;
}

.form-header p {
    font-size: 11px;
    color: #78847d;
}

.form-group {
    margin-bottom: 14px;
    min-width: 0;
}

.form-group label {
    display: block;
    font-size: 10px;
    font-weight: bold;
    color: #26493f;
    margin-bottom: 7px;
}

.form-group input,
.form-group select {
    width: 100%;
    height: 39px;
    border: 1px solid #dce5df;
    border-radius: 6px;
    background: #ffffff;
    padding: 0 10px;
    font-size: 11px;
    color: #29473e;
    outline: none;
}

.form-group input::placeholder {
    color: #718078;
}

.form-group select {
    cursor: pointer;
}

.input-with-icon {
    display: flex;
    width: 100%;
    height: 39px;
    border: 1px solid #dce5df;
    border-radius: 6px;
    overflow: hidden;
}

.input-icon {
    width: 38px;
    background: #f7f9f7;
    border-right: 1px solid #e5ebe7;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #42685b;
    flex-shrink: 0;
}

.input-with-icon input {
    border: none;
    border-radius: 0;
    height: 100%;
}

.form-row {
    display: grid;
    grid-template-columns: 1.3fr 0.9fr;
    gap: 10px;
}

.form-row.equal {
    grid-template-columns: 1fr 1fr;
}

.form-message {
    margin: 2px 0 8px;
    padding: 8px 10px;
    border-radius: 5px;
    font-size: 11px;
}

.form-message.success {
    background: #e8f5ef;
    color: #1d6a50;
}

.form-message.error {
    background: #fdebea;
    color: #a33a36;
}

.submit-button {
    width: 100%;
    height: 36px;
    border: none;
    border-radius: 5px;
    background: #206151;
    color: #ffffff;
    font-size: 11px;
    cursor: pointer;
    margin-top: 1px;
}

@media (max-width: 750px) {
    .booking-container {
        grid-template-columns: 1fr;
        gap: 25px;
        padding: 25px 16px;
    }

    .intro h1 {
        font-size: 25px;
    }
}

@media (max-width: 450px) {
    body {
        padding: 8px;
    }

    .booking-container {
        padding: 22px 12px;
    }

    .form-row,
    .form-row.equal {
        grid-template-columns: 1fr;
        gap: 0;
    }

    .booking-card {
        padding: 16px 12px;
    }
}
</style>