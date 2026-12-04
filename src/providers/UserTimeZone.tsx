import React from 'react';

interface TimeZoneContextValue {
    userHours: number;
}

interface UserTimeZoneProps {
    children: React.ReactNode;
}

export const TimeZoneContext = React.createContext<TimeZoneContextValue | undefined>(undefined);

/** Returns the user's current local hour from TimeZoneContext. */
export function useTimeZone(): TimeZoneContextValue {
    const context = React.useContext(TimeZoneContext);
    if (!context) {
        throw new Error('useTimeZone must be used within a UserTimeZone provider');
    }
    return context;
}

/** Provides the user's local hour to descendant components. */
export function UserTimeZone({ children }: UserTimeZoneProps) {
    const userDate = new Date();
    const userHours = userDate.getHours();

    return (
        <TimeZoneContext.Provider value={{ userHours }}>
            {children}
        </TimeZoneContext.Provider>
    );
}
