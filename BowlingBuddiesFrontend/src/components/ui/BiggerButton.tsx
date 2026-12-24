import type { ButtonProps } from "../../types/index.ts";

function BiggerButton(props: ButtonProps) {
  if (props.variant === "fill") {
    return (
      <>
        <button
          type={props.type}
          ref={props.ref}
          className={
            props.classOverride
              ? props.classOverride
              : `text-mh1 h-14.75 w-47.5 font-semibold bg-orange-100 py-2 px-8 rounded-m25 text-center cursor-pointer hover:bg-orangeHover-100 focus:border-2 focus:border-darkerBlue-100 active:w-45 active:h-13 ${props.classAppend}`
          }
          onClick={props.onClick}
        >
          {props.buttonName}
        </button>
      </>
    );
  } else if (props.variant === "no-fill") {
    return (
      <>
        <button
          type={props.type}
          ref={props.ref}
          className={
            props.classOverride
              ? props.classOverride
              : `border-orange-100 text-orange-100 border-2 h-14.75 w-47.5 text-mh1 font-semibold py-2 px-8 rounded-m25 text-center cursor-pointer hover:bg-orangeHover-100 hover:text-darkerBlue-100 focus:bg-orangeHover-100 focus:text-darkerBlue-100 focus:border-2 focus:border-darkerBlue-100 active:w-45 active:h-13 ${props.classAppend}`
          }
          onClick={props.onClick}
        >
          {props.buttonName}
        </button>
      </>
    );
  } else if (props.variant === "delete") {
    return (
      <>
        <button
          type={props.type}
          ref={props.ref}
          className={
            props.classOverride
              ? props.classOverride
              : `border-red-100 text-red-100 border-2 h-14.75 w-47.5 text-mh1 font-semibold py-2 px-8 rounded-m25 text-center cursor-pointer hover:bg-redHover-100 hover:text-white-100 focus:bg-redHover-100 focus:text-white-100 focus:border-2 focus:border-darkerBlue-100 active:w-45 active:h-13 ${props.classAppend}`
          }
          onClick={props.onClick}
        >
          {props.buttonName}
        </button>
      </>
    );
  }
}

export default BiggerButton;
