<script setup>
import { computed, ref } from 'vue';
import { hotelState } from '../state/hotelState';

const state = hotelState();
const arrival = ref("");
const departure = ref("");
const roomType = ref("all");
const availableOnly = ref(false);

const filteredRooms = computed(() => state.getRooms().filter(room => {
    const typeMatches = roomType.value === "all" || room.getTypeOfRoom() === roomType.value;
    const availabilityMatches = !availableOnly.value || !arrival.value || !departure.value ||
        state.isRoomAvailable(room.getNumber(), arrival.value, departure.value);
    return typeMatches && availabilityMatches;
}));

const isAvailable = (room) => {
    if (!arrival.value || !departure.value || arrival.value >= departure.value) return true;
    return state.isRoomAvailable(room.getNumber(), arrival.value, departure.value);
};

const addReservation = (room) => {
    document.getElementById('uj-foglalas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
</script>

<template>
    <section>
        <div class="container p-5">
            <div class="eyebrow">ÁTTEKINTÉS</div>
            <h2>Szobák elérhetősége</h2>
            <p class="subtitle">Válasszon időszakot a pontos foglaltság megtekintéséhez.</p>
            <div class="filters">
                <div class="filter-group"><label for="availabilityArrival">Érkezés</label><input v-model="arrival" type="date" id="availabilityArrival"></div>
                <div class="filter-group"><label for="availabilityDeparture">Távozás</label><input v-model="departure" type="date" id="availabilityDeparture"></div>
                <div class="filter-group"><label for="roomType">Szobatípus</label><select v-model="roomType" id="roomType"><option value="all">Mindegyik</option><option value="Single">Egyágyas</option><option value="Double">Kétágyas</option><option value="Triple">Háromágyas</option><option value="Family">Családi</option><option value="Suite">Lakosztály</option><option value="Deluxe">Deluxe</option></select></div>
                <label class="available-filter"><input v-model="availableOnly" type="checkbox" id="availableOnly">Csak szabad szobák</label>
            </div>
            <div class="rooms-grid" id="roomsGrid">
                <article class="room-card" v-for="room in filteredRooms" :key="room.getNumber()">
                    <div class="card-top"><div class="room-icon">♙</div><span class="status" :class="{ occupied: !isAvailable(room) }">{{ isAvailable(room) ? 'Szabad' : 'Foglalt' }}</span></div>
                    <div class="room-type" :class="room.getTypeOfRoom().toLowerCase()">{{ room.getTypeOfRoom() }}</div>
                    <h3 class="room-name">{{ room.getNumber() }}. szoba</h3>
                    <div class="room-details"><span>♧ {{ room.getCapacity() }} fő</span><span class="room-price">{{ room.getPrice().toLocaleString('hu-HU') }} Ft / éj</span></div>
                    <button class="book-btn" :disabled="!isAvailable(room)" @click="addReservation(room)">{{ isAvailable(room) ? 'Szoba foglalása' : 'Nem foglalható' }}</button>
                </article>
                <p v-if="filteredRooms.length === 0" class="empty-message">Nincs a szűrésnek megfelelő szoba.</p>
            </div>
        </div>
    </section>
</template>

<style scoped>
.rooms-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f7f9f8;
    color: #173b32;
    padding: 28px;
}

.container {
    max-width: 1200px;
    margin: auto;
}

.eyebrow {
    font-size: 10px;
    letter-spacing: 2px;
    color: #245c4c;
    margin-bottom: 10px;
}

h2 {
    font-family: Georgia, serif;
    font-size: 30px;
    font-weight: normal;
    color: #172c25;
    margin-bottom: 8px;
}

.subtitle {
    font-size: 12px;
    color: #89958f;
    margin-bottom: 20px;
}

.filters {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr auto;
    align-items: end;
    gap: 12px;
    background: white;
    padding: 20px;
    border: 1px solid #e7ece9;
    border-radius: 12px;
    margin-bottom: 18px;
}

.filter-group label {
    display: block;
    font-size: 11px;
    font-weight: bold;
    color: #285849;
    margin-bottom: 8px;
}

.filter-group input,
.filter-group select {
    width: 100%;
    height: 38px;
    padding: 0 10px;
    border: 1px solid #e3e9e6;
    border-radius: 5px;
    background: white;
    color: #294a40;
    font-size: 12px;
    outline: none;
}

.filter-group input:focus,
.filter-group select:focus {
    border-color: #16775b;
}

.available-filter {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 38px;
    white-space: nowrap;
    font-size: 11px;
    color: #52645d;
}



.room-card {
    background: #fff;
    border: 1px solid #e6ece9;
    border-top: 2px solid #159a70;
    border-radius: 11px;
    padding: 12px;
    min-width: 0;
    transition: box-shadow .2s, transform .2s;
}

.room-card:hover {
    box-shadow: 0 5px 18px rgba(24, 75, 57, .09);
    transform: translateY(-2px);
}

.card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
}

.room-icon {
    width: 38px;
    height: 38px;
    border-radius: 9px;
    background: #e9f3ef;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 17px;
    color: #286c55;
}

.status {
    background: #e5f5ee;
    color: #13815b;
    border-radius: 20px;
    padding: 4px 8px;
    font-size: 9px;
    font-weight: bold;
}

.status::before {
    content: '';
    display: inline-block;
    width: 5px;
    height: 5px;
    margin-right: 4px;
    border-radius: 50%;
    background: currentColor;
    vertical-align: 1px;
}

.status.occupied {
    background: #f5eee5;
    color: #b56d28;
}

.room-type {
    color: #c78a32;
    font-size: 9px;
    font-weight: bold;
    letter-spacing: 1px;
    margin-bottom: 5px;
}

.room-type.kétágyas {
    color: #46709a;
}

.room-type.lakosztály {
    color: #c77b2a;
}

.room-type.egyágyas {
    color: #c78a32;
}

.room-name {
    font-family: Georgia, serif;
    font-size: 20px;
    font-weight: normal;
    color: #1e3029;
    margin-bottom: 10px;
}

.room-details {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    color: #89958f;
    margin-bottom: 12px;
}

.room-price {
    color: #385c50;
    white-space: nowrap;
}

.book-btn {
    display: block;
    width: 100%;
    padding: 10px;
    border: none;
    border-radius: 4px;
    background: #195b49;
    color: white;
    font-size: 11px;
    font-weight: bold;
    cursor: pointer;
    transition: background .2s;
}

.book-btn:hover {
    background: #104332;
}

.book-btn:disabled {
    background: #a8b5af;
    cursor: not-allowed;
}

.empty-message {
    grid-column: 1 / -1;
    text-align: center;
    padding: 35px;
    color: #89958f;
    background: white;
    border-radius: 10px;
    font-size: 13px;
}

@media (max-width: 850px) {
    .rooms-grid {
        grid-template-columns: repeat(3, 1fr);
    }

    .filters {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 600px) {
    body {
        padding: 16px;
    }

    h1 {
        font-size: 25px;
    }

    .rooms-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .filters {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 380px) {
    .rooms-grid {
        grid-template-columns: 1fr;
    }
}
</style>