
# React NavBar Component

A responsive **React NavBar** component built with **Tailwind CSS**, **Lucide icons**, and **Framer Motion** for animated search interactions. This component is fully responsive, with a top bar for large screens and a main navigation bar with actions like search, favorites, profile, and cart.

----------

## Screenshots

**Large Screen**  

<img width="1440" height="245" alt="LargeScreenNav" src="https://github.com/user-attachments/assets/d4aecf84-7357-4d11-816e-0a99a9e38fae" />



**Small Screen**  

<img width="719" height="102" alt="SmallScreenNav" src="https://github.com/user-attachments/assets/f30b372e-1c37-4cb9-bfc3-ff1e52294307" />



----------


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

```bash
npm install react lucide-react framer-motion # or yarn add react lucide-react framer-motion
```

Make sure Tailwind CSS is configured in your project.

----------

## Usage

### NavBar Component
```bash
import  NavBar  from  './NavBar'; export  default  function  App() { return ( <div> <NavBar /> <main> <h1>Welcome to My App</h1> </main> </div>
  );
}
```

----------

### Animated Search Component

The search input is already integrated inside the `NavBar` via `SearchWithButtonExample`. You can also use it standalone if needed:

```bash
import  AnimatedSearch  from  './ui/Search'; export  default  function  Header() { return ( <header> <AnimatedSearch /> </header>
  );
}
```

----------

## Props & Customization

### Nav Links

Edit `navLinks` and `topLinks` arrays in `NavBar.tsx` to customize the links:

```bash
const navLinks = [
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
];

```

### Tailwind Customization

You can adjust:

-   Colors (`bg-orange-600`, `bg-gray-300`, etc.)
    
-   Hover effects (`hover:text-gray-400`)
    
-   Heights, widths, padding, and responsive breakpoints
    

----------


## Future Improvements

-   Implement **overlay search** with Framer Motion.
    
-   Add **mobile menu drawer** for small screens.
    
-   Integrate **user authentication** and **cart logic**.
    
-   Support dark mode and theme switching.
    

----------

## License

MIT © Mogamat Yaseen Kannemeyer

