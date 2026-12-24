import { useCallback, useEffect, useState } from "react";
import { BookingContext } from "./BookingContext.tsx";
import type {
  BookingContextTypes,
  BowlingCenterData,
  BookingProviderProps,
  AchievementData,
  ReservationData,
  PlayerData,
  UserData,
} from "../types/index.ts";
import {
  getBowlingCentersHandler,
  getNextFreeSlotHandler,
  getMyReservationsHandler,
  createReservationHandler,
  getAchievements,
  getAllBookedSlots,
  getJoinSlotHandler,
  joinPlayerHandler,
  addPlayerHandler,
  updateUserDataHandler,
  updateReservationHandler,
  deleteReservationHandler,
} from "../services/bookingService.ts";
import { getLoggedInUser } from "../services/loginRegister.ts";

export function BookingContextProvider({ children }: BookingProviderProps) {
  const [centers, setCenters] = useState<BowlingCenterData[]>([]);
  const [freeSlots, setFreeSlots] = useState<ReservationData[]>([]);
  const [joinSlots, setJoinSlots] = useState<ReservationData[]>([]);
  const [achievements, setAchievements] = useState<AchievementData[]>([]);
  const [allBookings, setAllBookings] = useState<ReservationData[]>([]);
  const [myReservations, setMyReservations] = useState<ReservationData[]>([]);
  const [isLoadingCenters, setIsLoadingCenters] = useState<boolean>(false);
  const [isLoadingFreeSlots, setIsLoadingFreeSlots] = useState<boolean>(false);
  const [isLoadingJoinSlots, setIsLoadingJoinSlots] = useState<boolean>(false);
  const [isLoadingAchievements, setIsLoadingAchievements] =
    useState<boolean>(false);
  const [isLoadingAllBookings, setIsLoadingAllBookings] =
    useState<boolean>(false);
  const [isLoadingMyReservations, setIsLoadingMyReservations] =
    useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<UserData>();

  const getUser = useCallback(async () => {
    try {
      setError(null);
      const res = await getLoggedInUser();
      setUser(res[0]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  }, []);

  useEffect(() => {
    void getUser();
  }, [getUser]);

  const fetchCenters = async () => {
    try {
      setIsLoadingCenters(true);
      setError(null);
      const res = await getBowlingCentersHandler();
      setCenters(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoadingCenters(false);
    }
  };

  const fetchAllBookings = async () => {
    try {
      setIsLoadingAllBookings(true);
      setError(null);
      const res = await getAllBookedSlots();
      setAllBookings(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoadingAllBookings(false);
    }
  };

  const fetchAchievements = async () => {
    try {
      setIsLoadingAchievements(true);
      setError(null);
      const res = await getAchievements();
      setAchievements(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoadingAchievements(false);
    }
  };

  const fetchJoinSlots = async () => {
    try {
      setIsLoadingJoinSlots(true);
      setError(null);
      const res = await getJoinSlotHandler();
      setJoinSlots(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoadingJoinSlots(false);
    }
  };

  const fetchFreeSlots = async () => {
    try {
      setIsLoadingFreeSlots(true);
      setError(null);
      const res = await getNextFreeSlotHandler();
      setFreeSlots(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoadingFreeSlots(false);
    }
  };

  const fetchMyReservations = async () => {
    try {
      setIsLoadingMyReservations(true);
      setError(null);
      const res = await getMyReservationsHandler();
      setMyReservations(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoadingMyReservations(false);
    }
  };

  const createNewReservation = async (data: ReservationData) => {
    try {
      await createReservationHandler(data);
      const res = await getMyReservationsHandler();
      setMyReservations(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const joinPlayer = async (resId: string, player: PlayerData) => {
    try {
      await joinPlayerHandler(resId, player);
      const reservations = await getMyReservationsHandler();
      setMyReservations(reservations);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const addPlayer = async (resId: string, player: PlayerData) => {
    try {
      await addPlayerHandler(resId, player);

      setFreeSlots((prevSlots) =>
        prevSlots.map((slot) =>
          slot.id === resId
            ? {
                ...slot,
                joinedPlayers: slot.joinedPlayers
                  ? [...slot.joinedPlayers, player]
                  : [player],
                numberOfPlayers: (slot.numberOfPlayers || 0) + 1,
              }
            : slot,
        ),
      );

      setMyReservations((prevReservations) =>
        prevReservations.map((res) =>
          res.id === resId
            ? {
                ...res,
                joinedPlayers: res.joinedPlayers
                  ? [...res.joinedPlayers, player]
                  : [player],
                numberOfPlayers: (res.numberOfPlayers || 0) + 1,
              }
            : res,
        ),
      );
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const updateUserData = async (userData: UserData[]) => {
    try {
      const res = await updateUserDataHandler(userData[0]);
      setUser(res[0]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const updateReservation = async (data: ReservationData) => {
    try {
      const response = await updateReservationHandler(data);
      if (response?.status === "success") {
        setMyReservations((prevReservations) =>
          prevReservations.map((res) =>
            res.id === data.id
              ? {
                  ...res,
                  ...data,
                  ...(response.price !== undefined && {
                    price: Number(response.updatedReservation.price),
                  }),
                  ...(response.priceWithShoes !== undefined && {
                    priceWithShoes: Number(
                      response.updatedReservation.priceWithShoes,
                    ),
                  }),
                }
              : res,
          ),
        );
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const deleteReservation = async (resId: string) => {
    try {
      await deleteReservationHandler(resId);
      const res = await getMyReservationsHandler();
      setMyReservations(res);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const value: BookingContextTypes = {
    isLoadingCenters,
    isLoadingFreeSlots,
    isLoadingMyReservations,
    isLoadingAllBookings,
    isLoadingAchievements,
    isLoadingJoinSlots,
    error,
    centers,
    freeSlots,
    myReservations,
    allBookings,
    achievements,
    joinSlots,
    user,
    getUser,
    fetchJoinSlots,
    fetchCenters,
    fetchFreeSlots,
    fetchMyReservations,
    fetchAllBookings,
    fetchAchievements,
    createReservation: createNewReservation,
    joinPlayer: joinPlayer,
    addPlayer: addPlayer,
    updateUserData,
    updateReservation,
    deleteReservation,
  };

  return <BookingContext value={value}>{children}</BookingContext>;
}
