/**
 * ============================================================================
 * TBC Tech School • შუალედური პროექტი 2
 * რესურსი: საჯარო API-ს წამოღების (Data Fetching) მაგალითები React-ში
 * ============================================================================
 * 
 * ⚠️ შენიშვნა: ეს ფაილი შეიცავს მხოლოდ და მხოლოდ API-სთან მუშაობის
 * საილუსტრაციო შაბლონებს (Snippets), რომლებიც შეგიძლიათ გამოიყენოთ
 * თქვენს საკუთარ პროექტში.
 */

import React, { useState, useEffect } from 'react';

// ============================================================================
// მაგალითი 1: კლასიკური fetch მოთხოვნა Loading და Error State-ებით
// ============================================================================
export function BasicFetchExample() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. იწყება ჩატვირთვა
    setIsLoading(true);
    setError(null);

    // 2. ვგზავნით მოთხოვნას საჯარო API-ზე (მაგ: Fake Store API)
    fetch('https://fakestoreapi.com/products?limit=5')
      .then((response) => {
        // აუცილებლად ვამოწმებთ HTTP სტატუსს (ok: true თუ 200-299)
        if (!response.ok) {
          throw new Error(`სერვერის შეცდომა: HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((result) => {
        setData(result);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('API Fetch Error:', err);
        setError(err.message || 'მონაცემების წამოღება ვერ მოხერხდა');
        setIsLoading(false);
      });
  }, []); // [] ნიშნავს რომ მხოლოდ ერთხელ გაეშვება Mount-ის დროს

  // UI-ის ასახვა მდგომარეობის (State) მიხედვით:
  if (isLoading) {
    return <div className="p-4 text-blue-600 font-semibold">მონაცემები იტვირთება...</div>;
  }

  if (error) {
    return <div className="p-4 text-rose-600 font-medium">დაფიქსირდა შეცდომა: {error}</div>;
  }

  return (
    <ul className="p-4 space-y-2">
      {data.map((item) => (
        <li key={item.id} className="p-3 bg-white shadow rounded-lg">
          {item.title} - ${item.price}
        </li>
      ))}
    </ul>
  );
}


// ============================================================================
// მაგალითი 2: async/await და AbortController (Clean-up & Race Conditions)
// ============================================================================
/**
 * რატომ გვჭირდება AbortController?
 * თუ მომხმარებელი სწრაფად ტოვებს გვერდს (Unmount), ან სწრაფად ცვლის ფილტრს,
 * ძველი მოთხოვნა უნდა შეწყდეს, რათა თავიდან ავირიდოთ Memory Leak და Race Condition.
 */
export function AsyncFetchWithAbortExample() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController(); // ვქმნით კონტროლერს
    const signal = controller.signal;

    const fetchRickAndMorty = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const res = await fetch('https://rickandmortyapi.com/api/character/?page=1', {
          signal: signal, // გადავცემთ სიგნალს fetch-ს
        });

        if (!res.ok) {
          throw new Error('პერსონაჟების წამოღება ვერ მოხერხდა!');
        }

        const json = await res.json();
        setCharacters(json.results || []);
      } catch (err) {
        // თუ მოთხოვნა განზრახ გაუქმდა ჩვენ მიერ, შეცდომად არ ჩავთვალოთ
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchRickAndMorty();

    // CLEANUP ფუნქცია: გაეშვება კომპონენტის დახურვისას
    return () => {
      controller.abort();
    };
  }, []);

  return null; // გამოიყენეთ ეს ლოგიკა თქვენს კომპონენტში
}


// ============================================================================
// მაგალითი 3: დინამიური ძებნა/ფილტრაცია Dependency Array-ით
// ============================================================================
/**
 * ყოველ ჯერზე, როდესაც `searchQuery` შეიცვლება,
 * useEffect თავიდან გაეშვება და გამოითხოვს შესაბამის მონაცემებს.
 */
export function DynamicSearchFetchExample({ searchQuery }) {
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // თუ საძიებო სიტყვა ცარიელია, არ ვაგზავნით მოთხოვნას
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const searchShows = async () => {
      try {
        setIsSearching(true);
        // მაგალითი TVMaze API-ზე
        const res = await fetch(
          `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(searchQuery)}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setResults(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err);
        }
      } finally {
        setIsSearching(false);
      }
    };

    // Debounce-ის მცირე იმიტაცია (მოთხოვნა გაიგზავნოს ბეჭდვის შეჩერებიდან 400ms-ში)
    const timeoutId = setTimeout(() => {
      searchShows();
    }, 400);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [searchQuery]); // დამოკიდებულია searchQuery-ზე!

  return null;
}
