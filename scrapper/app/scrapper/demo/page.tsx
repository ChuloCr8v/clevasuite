"use client";

import React, { useState, useMemo } from "react";
import {
  Button,
  Form,
  Input,
  Select,
  Slider,
  Switch,
  Table,
  Tag,
  Tooltip,
} from "antd";
import {
  Eye,
  Search,
  LayoutGrid,
  Table as TableIcon,
  Filter,
} from "lucide-react";
import { useForm, useWatch } from "antd/es/form/Form";
import CardWrapper from "@/app/components/global/CardWrapper";
import CustomLabel from "@/app/components/global/CustomLabel";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

const { Option } = Select;

type Product = {
  id: number;
  title: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
  seller: string;
  category: string;
};

const dummyData: Product[] = [
  {
    id: 1,
    title: "Wireless Noise Cancelling Headphones",
    price: "$249.99",
    rating: 4.7,
    reviews: 1204,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61D4Z3yKPAL._AC_SL1500_.jpg",
    seller: "Sony",
    category: "electronics",
  },
  {
    id: 2,
    title: "Ergonomic Office Chair with Lumbar Support",
    price: "$189.99",
    rating: 4.5,
    reviews: 786,
    image: "https://m.media-amazon.com/images/I/71Ih3HjUVEL._AC_SL1500_.jpg",
    seller: "ErgoComfort",
    category: "furniture",
  },
  {
    id: 3,
    title: "Smartwatch with Heart Rate & Sleep Tracking",
    price: "$99.99",
    rating: 4.3,
    reviews: 3342,
    image: "https://m.media-amazon.com/images/I/71YlH-4MUQL._AC_SL1500_.jpg",
    seller: "FitPulse",
    category: "wearables",
  },
  {
    id: 4,
    title: "Luxury Leather Recliner Chair",
    price: "$449.99",
    rating: 4.9,
    reviews: 643,
    image: "https://m.media-amazon.com/images/I/71f2Hq6vP6L._AC_SL1500_.jpg",
    seller: "HomeComfort",
    category: "furniture",
  },
];

const AmazonResultsPage = () => {
  const [form] = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 300]);
  const searchItem = useWatch("product", form);

  // Sync price range slider + inputs
  const handlePriceChange = (value: [number, number]) => {
    setPriceRange(value);
    form.setFieldsValue({ priceRange: value });
  };

  const handleInputChange = (index: number, value: number | null) => {
    if (value === null) return;
    const newRange: [number, number] =
      index === 0 ? [value, priceRange[1]] : [priceRange[0], value];
    setPriceRange(newRange);
    form.setFieldsValue({ priceRange: newRange });
  };

  // Filtering logic
  const filteredData = useMemo(() => {
    const filters = form.getFieldsValue();
    const { product, category, sort, rating, priceRange } = filters;

    let results = dummyData.filter((item) => {
      const priceValue = parseFloat(item.price.replace("$", ""));
      const matchesSearch =
        !product || item.title?.toLowerCase().includes(product?.toLowerCase());
      const matchesCategory =
        category === "all" || item.category === category?.toLowerCase();
      const matchesPrice =
        priceValue >= priceRange?.[0] && priceValue <= priceRange?.[1];
      const matchesRating =
        rating === "all"
          ? true
          : rating === "4plus"
          ? item.rating >= 4
          : item.rating >= 3;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    // Sorting logic
    if (sort === "price_low") {
      results = results.sort(
        (a, b) =>
          parseFloat(a.price.replace("$", "")) -
          parseFloat(b.price.replace("$", ""))
      );
    } else if (sort === "price_high") {
      results = results.sort(
        (a, b) =>
          parseFloat(b.price.replace("$", "")) -
          parseFloat(a.price.replace("$", ""))
      );
    } else if (sort === "rating") {
      results = results.sort((a, b) => b.rating - a.rating);
    } else if (sort === "reviews") {
      results = results.sort((a, b) => b.reviews - a.reviews);
    }

    return results;
  }, [form, priceRange, searchItem]);

  const handleSearch = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const columns = [
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (src: string) => (
        <img
          src={src}
          alt="product"
          className="h-12 w-12 rounded-md object-cover"
        />
      ),
    },
    {
      title: "Product Name",
      dataIndex: "title",
      key: "title",
      render: (text: string) => <span className="font-medium">{text}</span>,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (value: number) => (
        <span className="text-yellow-500 font-semibold">{value}★</span>
      ),
    },
    {
      title: "Reviews",
      dataIndex: "reviews",
      key: "reviews",
      render: (value: number) => value.toLocaleString(),
    },
    {
      title: "Seller",
      dataIndex: "seller",
      key: "seller",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
  ];

  // 🧩 Filter configuration array
  const filterItems = [
    {
      name: "category",
      label: "Category",
      element: (
        <Select className="text-left" size="large">
          <Option value="all">All Categories</Option>
          <Option value="electronics">Electronics</Option>
          <Option value="furniture">Furniture</Option>
          <Option value="wearables">Wearables</Option>
        </Select>
      ),
    },
    {
      name: "sort",
      label: "Sort By",
      element: (
        <Select className="text-left" size="large">
          <Option value="none">Default</Option>
          <Option value="price_low">Price: Low → High</Option>
          <Option value="price_high">Price: High → Low</Option>
          <Option value="rating">Top Rated</Option>
          <Option value="reviews">Most Reviewed</Option>
        </Select>
      ),
    },
    {
      name: "rating",
      label: "Minimum Rating",
      element: (
        <Select className="text-left" size="large">
          <Option value="all">All Ratings</Option>
          <Option value="4plus">4★ & above</Option>
          <Option value="3plus">3★ & above</Option>
        </Select>
      ),
    },
    {
      name: "priceRange",
      label: "Price Range ($)",
      element: (
        <div className="flex items-center gap-3">
          <Input
            type="number"
            min={0}
            max={priceRange[1]}
            value={priceRange[0]}
            onChange={(e) => handleInputChange(0, Number(e.target.value))}
            className="w-16"
            size="large"
          />
          <Slider
            range
            min={0}
            max={500}
            step={10}
            value={priceRange}
            onChange={(value) => handlePriceChange(value as [number, number])}
            className="flex-1"
          />
          <Input
            type="number"
            min={priceRange[0]}
            max={500}
            value={priceRange[1]}
            onChange={(e) => handleInputChange(1, Number(e.target.value))}
            className="w-16"
            size="large"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center px-4 lg:px-10">
      {/* Hero Section */}
      <div className="mb-10 text-center  lg:h-screen pt-48 w-screen flex flex-col justify-center items-center relative bg-gradient-to-b from-primary/20 to-transparent px-4">
        <div className="relative z-50 space-y-3">
          <h3 className="font-semibold text-3xl lg:text-6xl lg:-mt-60 dark:text-gray-200 text-gray-800">
            See Your Competition's{" "}
            <span className="block text-primary">Pricing Strategy</span>
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto mt-12">
            Search any Amazon product keyword and instantly view real competitor
            listings, pricing, and reviews.
          </p>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="max-w-5xl lg:-mt-[200px] w-full">
        <Form
          form={form}
          className="flex max-md:flex-col items-center w-full gap-2 max-w-xl place-self-center"
          initialValues={{
            category: "all",
            sort: "none",
            rating: "all",
            priceRange: priceRange,
          }}
        >
          <Form.Item
            name="product"
            className="w-full"
            rules={[{ required: true, message: "Please enter a product name" }]}
          >
            <Input
              size="large"
              className="w-full !bg-transparent h-12"
              allowClear
              placeholder="Search for a product..."
            />
          </Form.Item>
        </Form>

        {/* Filter Controls */}
        <CardWrapper className="shadow-sm flex flex-col items-end">
          <Form
            form={form}
            layout="vertical"
            className="grid md:grid-cols-2 lg:grid-cols-4 items-center gap-x-4 w-full"
          >
            {filterItems.map((filter) => (
              <Form.Item
                key={filter.name}
                name={filter.name}
                label={<CustomLabel label={filter.label} />}
                className="w-full"
              >
                {filter.element}
              </Form.Item>
            ))}
          </Form>
          <div className="w-full flex max-md:flex-col items-center justify-end gap-3 mt-3">
            <Button
              type="default"
              onClick={handleSearch}
              loading={isLoading}
              icon={<Filter className="h-4 w-4" />}
              size="large"
              className="md:place-self-end max-md:w-full px-12 !bg-background/30 backdrop-blur-sm border-primary text-primary"
            >
              Apply Filters
            </Button>
            <Button
              size="large"
              loading={isLoading}
              className="max-md:w-full  rounded-md px-12  text-gray-300 border-none"
              type="primary"
              // disabled={!searchItem}
              icon={<Search className="h-3.5 -ml-1 mt-1" />}
              iconPosition="end"
              onClick={handleSearch}
            >
              Search
            </Button>
          </div>
        </CardWrapper>
      </div>

      <div className="flex items-center justify-center mt-3 text-sm text-gray-600 dark:text-gray-300">
        <Eye className="h-4 w-4 mr-1 text-primary" /> Live demo – Competitor
        data
      </div>

      {/* Results */}
      <div
        className={twMerge(
          "mt-10 w-full max-w-6xl flex flex-col gap-4 items-end",
          !filteredData.length && "hidden"
        )}
      >
        <Tooltip title="Toggle view">
          <CardWrapper className="w-fit p-2 flex items-center gap-2">
            <LayoutGrid
              className={`h-5 w-5 ${
                viewMode === "grid" ? "text-primary" : "text-gray-500"
              }`}
            />
            <Switch
              checked={viewMode === "table"}
              onChange={(checked) => setViewMode(checked ? "table" : "grid")}
            />
            <TableIcon
              className={`h-5 w-5 ${
                viewMode === "table" ? "text-primary" : "text-gray-500"
              }`}
            />
          </CardWrapper>
        </Tooltip>
        {viewMode === "grid" ? (
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
            layout
          >
            {filteredData.map((item) => (
              <CardWrapper key={item.id} className="rounded-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="rounded-lg w-full h-48 object-cover mb-3"
                />
                <h4 className="font-medium text-lg line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-primary font-semibold mt-1">{item.price}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.rating}★ ({item.reviews.toLocaleString()} reviews)
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Seller: {item.seller}
                </p>
              </CardWrapper>
            ))}
          </motion.div>
        ) : (
          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            loading={isLoading}
            pagination={{ pageSize: 10 }}
            className="rounded-xl overflow-hidden shadow-sm dark:bg-background  w-full"
          />
        )}
      </div>
    </div>
  );
};

export default AmazonResultsPage;
