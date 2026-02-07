
# React NavBar Component

A responsive **React NavBar** component built with **Tailwind CSS**, **Lucide icons**, and **Framer Motion** for animated search interactions. This component is fully responsive, with a top bar for large screens and a main navigation bar with actions like search, favorites, profile, and cart.

## Features

-   **Responsive Layout**
    
    -   Top bar with quick links on large screens (`lg:` breakpoint).
        
    -   Main navigation bar with logo, links, and action buttons.
        
-   **Icons**  
    Uses [Lucide React](https://lucide.dev/) for heart, search, user, shopping bag, and menu icons.
    
-   **Search Component**
    
    -   Animated search icon for small screens.
        
    -   Large-screen search input button with hover effects.
        
    -   Placeholder logic for overlay implementation using Framer Motion.
        
-   **Tailwind Styling**  
    Fully styled with Tailwind for rapid customization and theming.
    

----------

## Installation

Install the required dependencies:

`npm install react lucide-react framer-motion # or yarn add react lucide-react framer-motion` 

Make sure Tailwind CSS is configured in your project.

----------

## Usage

### NavBar Component

`import  NavBar  from  './NavBar'; export  default  function  App() { return ( <div> <NavBar /> <main> <h1>Welcome to My App</h1> </main> </div>
  );
}` 

----------

### Animated Search Component

The search input is already integrated inside the `NavBar` via `SearchWithButtonExample`. You can also use it standalone if needed:

`import  AnimatedSearch  from  './ui/Search'; export  default  function  Header() { return ( <header> <AnimatedSearch /> </header>
  );
}` 

----------

## Props & Customization

### Nav Links

Edit `navLinks` and `topLinks` arrays in `NavBar.tsx` to customize the links:

`const navLinks = [
  { label: "New", href: "/" },
  { label: "Mens", href: "/about" },
  { label: "Womens", href: "/services" },
  { label: "Kids", href: "/contact" },
  { label: "Sport", href: "/contact" },
]; const topLinks = [
  { label: "Find a Store", href: "/help" },
  { label: "Help", href: "/track" },
  { label: "Join Us", href: "/contact" },
  { label: "Sign In", href: "/contact" },
];` 

### Tailwind Customization

You can adjust:

-   Colors (`bg-orange-600`, `bg-gray-300`, etc.)
    
-   Hover effects (`hover:text-gray-400`)
    
-   Heights, widths, padding, and responsive breakpoints
    

----------

## Screenshots

**Large Screen**  

**Small Screen**  

----------

## Future Improvements

-   Implement **overlay search** with Framer Motion.
    
-   Add **mobile menu drawer** for small screens.
    
-   Integrate **user authentication** and **cart logic**.
    
-   Support dark mode and theme switching.
    

----------

## License

MIT © [Your Name]

----------

I can also create a **ready-to-paste GitHub folder structure** for this component, with the `NavBar` and `Search` files organized properly and a `package.json` example if you want.

Do you want me to do that next?

its a nike website nav bar for ther acg(all condition gear colloection)

Perfect! Then we can make the README more **branded and specific** to the Nike ACG (All Conditions Gear) style. I can rewrite it to highlight that it’s a **Nike ACG-inspired responsive NavBar** with Tailwind and Lucide icons, keeping your search and action features. Here’s an updated version:

----------

# Nike ACG Responsive NavBar Component

A **responsive React NavBar** inspired by **Nike ACG (All Conditions Gear)**. Built with **Tailwind CSS**, **Lucide icons**, and **Framer Motion** for animated search interactions. Designed to handle both **large screen layouts** and **mobile-friendly navigation**.

This NavBar is perfect for e-commerce sites or Nike ACG fan projects.

----------

## Features

-   **Responsive Layout**
    
    -   Large screens: top bar with quick links, main navigation, and action buttons.
        
    -   Small screens: collapsible menu and search icon.
        
-   **Nike Branding**
    
    -   Logo placeholders for Nike and ACG logos.
        
    -   Tailwind-based color scheme (`orange`, `gray`, `white`) inspired by Nike ACG branding.
        
-   **Search Functionality**
    
    -   Small screen: search icon button.
        
    -   Large screen: search input with hover animations.
        
    -   Framer Motion placeholder for future overlay animations.
        
-   **Action Buttons**
    
    -   Favorites (Heart icon)
        
    -   Profile (User icon)
        
    -   Shopping Cart (ShoppingBag icon)
        
    -   Mobile menu (Menu icon)
        
-   **Tailwind Styling**  
    Fully customizable for colors, sizing, and hover effects.
    

----------

## Installation

Install dependencies:

`npm install react lucide-react framer-motion # or yarn add react lucide-react framer-motion` 

Ensure Tailwind CSS is configured.

----------

## Usage

### NavBar Component

`import  NavBar  from  './NavBar'; export  default  function  App() { return ( <div> <NavBar /> <main> <h1>Welcome to Nike ACG Store</h1> </main> </div>
  );
}` 

----------

### Animated Search Component

The `SearchWithButtonExample` component is included in the NavBar but can also be used separately:

`import  AnimatedSearch  from  './ui/Search'; export  default  function  Header() { return ( <header> <AnimatedSearch /> </header>
  );
}` 

----------

## Customization

### Nav Links

Edit `navLinks` and `topLinks` inside `NavBar.tsx`:

`const navLinks = [
  { label: "New", href: "/" },
  { label: "Mens", href: "/mens" },
  { label: "Womens", href: "/womens" },
  { label: "Kids", href: "/kids" },
  { label: "Sport", href: "/sport" },
]; const topLinks = [
  { label: "Find a Store", href: "/find-store" },
  { label: "Help", href: "/help" },
  { label: "Join Us", href: "/join" },
  { label: "Sign In", href: "/signin" },
];` 

### Styling

Tailwind classes are used for:

-   Colors (`bg-orange-600`, `bg-gray-300`)
    
-   Hover effects (`hover:text-gray-400`)
    
-   Rounded buttons for icons
    
-   Responsive layouts (`lg:hidden`, `hidden lg:flex`)
    

----------

## Screenshots

**Large Screen (Desktop)**  

**Small Screen (Mobile)**  

----------

## Future Improvements

-   Animated overlay search with Framer Motion.
    
-   Mobile menu drawer for navigation links.
    
-   Real e-commerce integration (cart, auth).
    
-   Dark mode support.
    

----------

## License

MIT © Mogamat Yaseen Kannemeyer