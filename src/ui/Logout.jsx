import { PiSignOutBold } from "react-icons/pi";
import ButtonIcon from "./ButtonIcon";
import { useLogout } from "../features/authentication/useLogout";
import SpinnerMini from "../ui/SpinnerMini";

function LogOut() {
  const { logout, isLoading } = useLogout();
  return (
    <ButtonIcon disabled={isLoading} onClick={logout}>
      {!isLoading ? <PiSignOutBold /> : <SpinnerMini />}
    </ButtonIcon>
  );
}

export default LogOut;
