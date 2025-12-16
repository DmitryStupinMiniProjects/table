import {useState} from "react";
import users from "./data.json";
import BaseTable from "./components/BaseTable";
import MarketCapCell from "./components/MarketCapCell";
import CountryBadges from "./components/CountryBadges";
import PhoneFormatter from "./components/PhoneFormatter";
import InputFilter from "./components/InputFilter";

const header = {
  firstName: "Имя",
  lastName: "Фамилия",
  email: "Email",
  phone: "Телефон",
  image: "Фото",
  marketCap: "Капитализация",
  developedCountries: "Страны"
};

export default function App() {
  const [filters, setFilters] = useState({});
  const [emailValue, setEmailValue] = useState("")

  console.log(emailValue)

  const onFilter = ({key, value}) => {
    setFilters(prev => ({...prev, [key]: value}));
  };

  const clearAllFilters = () => {
    setFilters({})
    setEmailValue("")
  }

  const onEmailInput = (value) => {
    setEmailValue(value)
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {Object.keys(filters).length > 0 && (
        <button
          onClick={clearAllFilters}
          type="button"
          className="px-4 py-2 w-full bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition"
        >
          Очистить фильтры
        </button>
      )}
      <BaseTable
        rows={users}
        header={header}
        filters={filters}
        renderHeader={{
          email: ({key}) => (
            <InputFilter
              column={key}
              placeholder="Search email..."
              onFilter={onFilter}
              onInput={onEmailInput}
              value={emailValue}
            />
          )
        }}
        renderCell={{
          email: ({value}) => (
            <a
              href={`mailto:${value}`}
              className="text-blue-500 underline"
            >
              {value}
            </a>
          ),
          image: ({value}) => (
            <img
              src={value}
              className="w-12 h-12 rounded-full object-cover"
              alt={value}
            />
          ),
          marketCap: ({value}) => (
            <MarketCapCell value={value} />
          ),
          developedCountries: ({value}) => (
            <CountryBadges value={value} />
          ),
          phone: ({value}) => (
            <PhoneFormatter value={value} />
          )
        }}
      />

    </div>
  );
}
