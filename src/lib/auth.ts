import { useState } from "react";

export function useAuth() {
  return {
    user: {
      id: "master-user",
      email: "mestra@eter-negro.com",
    },
    loading: false,
  };
}
