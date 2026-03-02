import React, { createContext, useContext, useEffect, useState } from "react";
import { apiService, ProfileData } from "../services/yogkulam.api";

type UserContextType = {
  profile: ProfileData | null;
  loading: boolean;
  error: string | null;
  refetchProfile: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = () => {
    setLoading(true);
    setError(null);
    apiService
      .getProfile()
      .then((res) => {
        setProfile(res.data);
      })
      .catch((err: Error) => {
        setError(err.message ?? "Failed to load profile.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <UserContext.Provider
      value={{ profile, loading, error, refetchProfile: fetchProfile }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
