import React from "react";
import { LoaderOne } from "@/components/ui/loader";
import Loader from "@/components/Global/loader";
Loader

const loading = () => {
  return (
    <div className="h-screen w-full flex items-center justify-center">
      ( <Loader state>...Loading</Loader>)

    </div>
  )
}

export default loading;