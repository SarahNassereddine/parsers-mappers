import { CSVCakeMapper } from "../../src/mappers/Cake.mapper";
import { Cake } from "../../src/model/cake.model";


describe("CSVCakeMapper", () => {
    const mapper = new CSVCakeMapper();

    // data[0] is reserved for the Order ID (consumed separately by
    // CSVOrderMapper) - this mapper never reads it.
    const validCsvRow: string[] = [
        "3001",           // 0: Order ID (ignored by this mapper)
        "Birthday",       // 1: type
        "Chocolate",      // 2: flavor
        "Vanilla Cream",  // 3: filling
        "10",             // 4: size
        "3",              // 5: layers
        "Buttercream",    // 6: frostingType
        "Chocolate",      // 7: frostingFlavor
        "Floral",         // 8: decorationType
        "Red",            // 9: decorationColor
        "Happy Birthday", // 10: customMessage
        "Round",          // 11: shape
        "Nuts",           // 12: allergies
        "Organic Sugar",  // 13: specialIngredients
        "Box"             // 14: packagingType
    ];

    describe("map()", () => {
        it("should correctly map a valid CSV row to a Cake instance", () => {
            const cake = mapper.map(validCsvRow);

            expect(cake).toBeInstanceOf(Cake);
            expect(cake.getType()).toBe("Birthday");
            expect(cake.getFlavor()).toBe("Chocolate");
            expect(cake.getFilling()).toBe("Vanilla Cream");
            expect(cake.getSize()).toBe(10);
            expect(cake.getLayers()).toBe(3);
            expect(cake.getFrostingType()).toBe("Buttercream");
            expect(cake.getFrostingFlavor()).toBe("Chocolate");
            expect(cake.getDecorationType()).toBe("Floral");
            expect(cake.getDecorationColor()).toBe("Red");
            expect(cake.getCustomMessage()).toBe("Happy Birthday");
            expect(cake.getShape()).toBe("Round");
            expect(cake.getAllergies()).toBe("Nuts");
            expect(cake.getSpecialIngredients()).toBe("Organic Sugar");
            expect(cake.getPackagingType()).toBe("Box");
        });

        it("should parse the numeric fields (size, layers) as numbers", () => {
            const cake = mapper.map(validCsvRow);

            expect(typeof cake.getSize()).toBe("number");
            expect(typeof cake.getLayers()).toBe("number");
        });

        // This test documents a KNOWN GAP discussed in review: CakeBuilder's
        // validation only checks for null/undefined, so a non-numeric size
        // (parseInt -> NaN) currently slips through silently instead of throwing.
        it("currently does NOT throw when size is non-numeric (NaN slips through validation)", () => {
            const brokenRow = [...validCsvRow];
            brokenRow[4] = "not-a-number"; // size

            const cake = mapper.map(brokenRow);
            expect(cake.getSize()).toBeNaN();
        });

        it("should throw when a required property is undefined (row too short)", () => {
            const shortRow = validCsvRow.slice(0, 10); // missing several trailing fields

            expect(() => mapper.map(shortRow)).toThrow();
        });
    });

    describe("reverseMap()", () => {
        it("should convert a Cake instance back into a CSV row (excluding the order id slot)", () => {
            const cake = mapper.map(validCsvRow);
            const result = mapper.reverseMap(cake);

            expect(result).toEqual(validCsvRow.slice(1));
        });

        it("should serialize numeric fields (size, layers) back to strings", () => {
            const cake = mapper.map(validCsvRow);
            const result = mapper.reverseMap(cake);

            expect(result[3]).toBe("10"); // size
            expect(result[4]).toBe("3");  // layers
        });
    });
});