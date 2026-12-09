"use client";

import { useState, useEffect } from "react";

// Birth: 1 January 1993, 04:30 WIB (UTC+7).
// Stored as a real instant: 04:30 WIB = 21:30 UTC on 31 December 1992.
const BIRTH_DATE_UTC = new Date(Date.UTC(1992, 11, 31, 21, 30, 0));
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

interface Duration {
    years: number;
    months: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

// Calculates the age in WIB for every visitor, so the result does not
// depend on the visitor's own time zone.
function calculateAge(birthDate: Date): Duration {
    const now = new Date(Date.now() + WIB_OFFSET_MS);
    const birth = new Date(birthDate.getTime() + WIB_OFFSET_MS);

    let years = now.getUTCFullYear() - birth.getUTCFullYear();
    let months = now.getUTCMonth() - birth.getUTCMonth();
    let days = now.getUTCDate() - birth.getUTCDate();
    let hours = now.getUTCHours() - birth.getUTCHours();
    let minutes = now.getUTCMinutes() - birth.getUTCMinutes();
    let seconds = now.getUTCSeconds() - birth.getUTCSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const prevMonthLastDay = new Date(
            Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0)
        ).getUTCDate();
        days += prevMonthLastDay;
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    return { years, months, days, hours, minutes, seconds };
}

export function LiveAge() {
    const [age, setAge] = useState<Duration | null>(null);

    useEffect(() => {
        const updateAge = () => {
            setAge(calculateAge(BIRTH_DATE_UTC));
        };

        updateAge(); // Initial calculation
        const interval = setInterval(updateAge, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!age) {
        // Shown in the static HTML (for search engines and visitors without
        // JavaScript) until the live counter loads in the browser.
        return <span>Born 1 January 1993</span>;
    }

    return (
        <span>
            {age.years} years, {age.months} months, {age.days} days, {age.hours} hours, {age.minutes} minutes, and {age.seconds} seconds
        </span>
    );
}
