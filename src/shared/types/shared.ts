import type { ReactNode, HTMLAttributes } from "react";


type BaseProps = {
  children: ReactNode;
  className: string;
};

type ListProps = {
  children: ReactNode;
  className?: string;
  rest?: ReactNode;
};

type ButtonProps = {
  children: ReactNode;
  className: string;
  onClick?: () => void;
  disabled?: boolean;
  rest?: ReactNode;
};

type ItemProps = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  rest?: ReactNode;
}

type ContainerPick = Partial<BaseProps> & {
  rest?: ReactNode;
  onClick?: () => void;
};

type ForwardContainerPick = BaseProps & HTMLAttributes<HTMLDivElement>;

type DragType = "jobs" | "rotated" | "pop-up";

type NextButtonProps = {
  type?: string;
  text?: string;
  className?: string;
  classNameSvg?: string;
};

type DragAndScrollPick = {
  children: ReactNode;
  type: DragType;
};

type WrapperProps = BaseProps;

type WrapperAdaptiveProps = {
  size: number;
  mobileVersion: ReactNode;
  desktopVersion: ReactNode;
};

type SocialListProps = {
  type: string;
};

export type {
  ListProps,
  ButtonProps,
  ItemProps,
  ContainerPick,
  DragAndScrollPick,
  ForwardContainerPick,
  NextButtonProps,
  WrapperProps,
  WrapperAdaptiveProps,
  SocialListProps,
};