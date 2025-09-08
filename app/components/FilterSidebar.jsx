"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

export default function FilterSidebar({ onFilterChange }) {
  const [selectedCategories, setSelectedCategories] = useState([])
  const [priceRange, setPriceRange] = useState([0, 200000])

  const categories = ["Electronics", "Clothing", "Footwear"]

  const handleCategoryChange = (category) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category]

    setSelectedCategories(updated)
    onFilterChange({
      categories: updated,
      price: priceRange,
    })
  }

  const handlePriceChange = (range) => {
    setPriceRange(range)
    onFilterChange({
      categories: selectedCategories,
      price: range,
    })
  }

  return (
    <Card className="p-4 sticky top-4 h-fit">
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Categories */}
        <div className="mb-6">
          <Label className="mb-2 block font-semibold">Categories</Label>
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2 mb-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => handleCategoryChange(category)}
              />
              <Label htmlFor={category}>{category}</Label>
            </div>
          ))}
        </div>

        {/* Price Slider */}
        <div>
          <Label className="mb-2 block font-semibold">Price Range</Label>
          <Slider
            value={priceRange}
            min={0}
            max={200000}
            step={1000}
            onValueChange={handlePriceChange}
          />
          <div className="flex justify-between text-sm mt-2">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
