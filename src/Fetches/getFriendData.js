import { useCallback } from "react";

const useGetFriendData = (currentFriend, setFriendData, setLoading) => {
  const getFriendData = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/getFriendData?friend=${currentFriend}`
      );
      const data = await response.json();

      console.log("wagwam", data);

      setFriendData(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }, [setFriendData]);

  return getFriendData;
};

export default useGetFriendData;
