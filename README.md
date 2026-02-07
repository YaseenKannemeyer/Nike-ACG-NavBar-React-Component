
# React NavBar Component

A responsive **React NavBar** component built with **Tailwind CSS**, **Lucide icons**, and **Framer Motion** for animated search interactions. This component is fully responsive, with a top bar for large screens and a main navigation bar with actions like search, favorites, profile, and cart.

----------

## Screenshots

**Large Screen**  

<img width="1440" height="221" alt="Screenshot 2026-02-07 at 23 13 15" src="https://github.com/user-attachments/assets/9d78603a-cc0e-4b7e-b2fc-f2015d43a859" />



**Small Screen**  


<img width="918" height="155" alt="Screenshot 2026-02-07 at 23 14 00" src="https://github.com/user-attachments/assets/d23c8c87-0891-4294-8464-92ea6243b074" />

**Burger Menu**  

<img width="916" height="749" alt="Screenshot 2026-02-07 at 23 12 34" src="https://github.com/user-attachments/assets/0f2ff374-6f4b-4033-bd1b-feac34f4f24b" />


----------


## Features

-   **Responsive Layout**
    
    -   Top bar with quick links on large screens (`lg:` breakpoint).
        
    -   Main nav bar with logo, links, and action icons.
        
    -   Mobile-friendly **burger menu** for small screens with additional navigation items and CTAs.
        
-   **Icons**  
    Uses [Lucide React](https://lucide.dev/) for heart, shopping bag, user, menu, and other utility icons.
    
-   **Search Component**
    
    -   Integrated animated search icon/input (`SearchWithButtonExample`).
        
    -   Works for both mobile and desktop screens.
        
    -   Placeholder logic for overlay implementation using Framer Motion.
        
-   **Burger Menu**
    
    -   Slide-in menu on mobile using [react-burger-menu](https://github.com/negomi/react-burger-menu).
        
    -   Automatically closes when clicking outside.
        
    -   Includes extra items: Help, Orders, Bag, and Find a Store.
        
    -   CTA buttons: Join Us, Sign In.
        
-   **Tailwind Styling**  
    Fully styled with Tailwind for easy customization and theming.
    
----------

## Installation

Install the required dependencies:

```bash
npm install react lucide-react framer-motion # or yarn add react lucide-react framer-motion
```

Make sure Tailwind CSS is configured in your project.

----------


## License

MIT © Mogamat Yaseen Kannemeyer

