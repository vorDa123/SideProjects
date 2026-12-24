import BiggerButton from "../../components/ui/BiggerButton.tsx";
import type { ModalProps } from "../../types";
import { useBooking } from "../../hooks/useBooking.tsx";
function EditBookModalFooter(props: ModalProps) {
  const { deleteReservation } = useBooking();
  const handleCancel = async () => {
    await deleteReservation!(props.myReservationData?.id!);
    props.onClose;
  };
  return (
    <>
      <div className="col-span-5 mt-5 self-center">
        <div className="flex flex-col gap-2 md:flex-row-reverse lg:gap-5">
          <BiggerButton variant="fill" buttonName="SAVE" type="submit" />
          <BiggerButton
            variant="delete"
            buttonName="DELETE"
            onClick={handleCancel}
            type="button"
          />
        </div>
      </div>
      <div className="col-span-3 mt-5 self-end">
        <div className="text-center">
          <p>Price per person:</p>
          <p className="text-mh1 font-semibold">
            {props.myReservationData?.price} EUR
          </p>
          <p className="text-mdisclaimer md:text-tdisclaimer">
            Shoes not included in price
          </p>
        </div>
      </div>
    </>
  );
}

export default EditBookModalFooter;
