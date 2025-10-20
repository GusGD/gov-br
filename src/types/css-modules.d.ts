declare module "*.module.css" {
  const classes: { 
    [key: string]: string;
    header?: string;
    container?: string;
    leftSection?: string;
    menuButton?: string;
    menuIcon?: string;
    rightSection?: string;
    separator?: string;
    iconButton?: string;
    iconContent?: string;
    avatar?: string;
    userIcon?: string;
    logo?: string;
    logoImage?: string;
    logoText?: string;
    title?: string;
    subtitle?: string;
    menu?: string;
    menuLink?: string;
    footer?: string;
    text?: string;
    regularText?: string;
    boldText?: string;
    button?: string;
    variantDefault?: string;
    variantGhost?: string;
    variantOutline?: string;
    variantSecondary?: string;
    variantDestructive?: string;
    variantLink?: string;
    sizeDefault?: string;
    sizeSm?: string;
    sizeLg?: string;
    sizeIcon?: string;
    avatarImage?: string;
    avatarFallback?: string;
    horizontal?: string;
    vertical?: string;
    mainTemplate?: string;
    main?: string;
    content?: string;
    imageSection?: string;
    supportImage?: string;
    serviceSection?: string;
    serviceImage?: string;
    serviceCards?: string;
    serviceCard?: string;
  };
  export default classes;
}

declare module "*.css" {
  const classes: { [key: string]: string };
  export default classes;
}
