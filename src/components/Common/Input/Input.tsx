
import type{ ChangeEvent,MouseEvent, KeyboardEvent, FocusEvent, HTMLInputTypeAttribute } from "react";

interface IInputProps {
    id?: string,
    value?: string,
    disabled?: boolean,
    type?:HTMLInputTypeAttribute,
    checked?: boolean,
    className?:string,
    onChange?:(e:ChangeEvent<HTMLInputElement>)=>void,
    onBlur?:(e:FocusEvent<HTMLInputElement>)=>void,
    onClick?:(e:MouseEvent< HTMLInputElement>)=>void,
    onKeyDown?:(e:KeyboardEvent<HTMLInputElement>)=>void,
    placeholder?: string,
}

const Input = ({id, value,
  disabled,
  type,
  className,
  placeholder,
  checked,
  onChange,
  onBlur,
  onClick,
  onKeyDown}: IInputProps) => {
        return (
    <input
      id={id}
      value={value}
      type={type}
      className={className}
      placeholder={placeholder}
      disabled={disabled}
      checked={checked}
      onChange={onChange}
      onBlur={onBlur}
      onClick={onClick}
      onKeyDown={onKeyDown}
    />
    )

}
export default Input;