const GET_AVAILABILITY_URL = "https://getreservationavailability-jom4xg72oa-uc.a.run.app";
const MAKE_RESERVATION_URL = "https://makereservation-jom4xg72oa-uc.a.run.app";
const GET_RESERVATION_METADATA_URL = "https://getreservationmetadata-jom4xg72oa-uc.a.run.app";
export const CAPACITY_ORG_ID = "5uzKvHNZKe5ifvCQV6Em";

export const getAvailability = async (date, reservationTypeId, staffPreference, people) => {
  console.log(`[API] Checking availability for ${date} with type ${reservationTypeId}, staff ${staffPreference}, people ${people}...`);

  try {
    const params = new URLSearchParams({
      orgId: CAPACITY_ORG_ID,
      date: date,
      reservationTypeId: reservationTypeId,
      staffPreference: staffPreference,
      people: people.toString(),
    });

    const response = await fetch(GET_AVAILABILITY_URL + "?" + params.toString());

    if (!response.ok) throw new Error("API Error");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API failed", error);
    throw error;
  }
};

export const getReservationMetadata = async () => {
  try {
    const params = new URLSearchParams({
      orgId: CAPACITY_ORG_ID
    });
    const response = await fetch(GET_RESERVATION_METADATA_URL + "?" + params.toString());
    if (!response.ok) throw new Error("API Error");
    return await response.json();
  } catch (error) {
    console.error("Metadata API failed", error);
    throw error;
  }
};

export const createBooking = async (date, selectedSlot, reservationTypeId, staffPreference, people, customerInfo) => {
  console.log("[API] Creating booking with payload...", { date, selectedSlot, reservationTypeId, staffPreference, people, customerInfo });

  try {
    const payload = {
      orgId: CAPACITY_ORG_ID,
      date: date,
      start: selectedSlot,
      reservationTypeId: reservationTypeId,
      staffPreference: staffPreference,
      people: people,
      customer: customerInfo,
    };

    const response = await fetch(MAKE_RESERVATION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error("API Error");
    return await response.json();
  } catch (error) {
    console.error("API failed", error);
    throw error;
  }
};