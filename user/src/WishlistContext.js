// import React, { createContext, useContext, useState } from "react";

// // Create Context
// const WishlistContext = createContext();

// // Hook to use context
// export const useWishlist = () => useContext(WishlistContext);

// // Provider component
// export const WishlistProvider = ({ children }) => {
//   const [wishlist, setWishlist] = useState([]);

//   const addToWishlist = (item) => {
//     setWishlist((prev) => {
//       // Avoid duplicates by checking `id`
//       if (!prev.find((i) => i.id === item.id)) {
//         return [...prev, item];
//       }
//       return prev;
//     });
//   };

//   const removeFromWishlist = (id) => {
//     setWishlist((prev) => prev.filter((item) => item.id !== id));
//   };

//   return (
//     <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist }}>
//       {children}
//     </WishlistContext.Provider>
//   );
// };


import React, { createContext, useContext, useState } from "react";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (item) => {
    setWishlist((prev) => {
      if (!prev.find((i) => i.id === item.id)) {
        return [...prev, item];
      }
      return prev;
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  // Add count to context value
  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider 
      value={{ 
        wishlist, 
        addToWishlist, 
        removeFromWishlist,
        wishlistCount // Add this line
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};