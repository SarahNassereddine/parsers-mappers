import { XMLToyMapper } from "../../src/mappers/Toy.mapper";
import { Toy } from "../../src/model/toy.model";

// Adjust the two import paths above to match your actual project structure
// if this test file does not live in a `mappers/__tests__` folder.

describe("XMLToyMapper", () => {
    const mapper = new XMLToyMapper();

    // Mirrors the shape produced by xml2js with explicitArray: true -
    // every leaf field comes back wrapped in a single-element array.
    const validXmlRow: { [key: string]: string[] } = {
        OrderID: ["5001"],
        Type: ["Plush Toy"],
        AgeGroup: ["13+"],
        Brand: ["FunTime"],
        Material: ["Fabric"],
        BatteryRequired: ["Yes"],
        Educational: ["Yes"],
        Price: ["247"],
        Quantity: ["7"]
    };

    describe("map()", () => {
        it("should unwrap single-element arrays and map to a Toy instance", () => {
            const toy = mapper.map(validXmlRow);

            expect(toy).toBeInstanceOf(Toy);
            expect(toy.getType()).toBe("Plush Toy");
            expect(toy.getAgeGroup()).toBe("13+");
            expect(toy.getBrand()).toBe("FunTime");
            expect(toy.getMaterial()).toBe("Fabric");
            expect(toy.getBatteryRequired()).toBe("Yes");
            expect(toy.getEducational()).toBe("Yes");
        });

        it("should store plain strings on the built Toy, not arrays", () => {
            const toy = mapper.map(validXmlRow);

            expect(typeof toy.getType()).toBe("string");
            expect(typeof toy.getAgeGroup()).toBe("string");
            expect(typeof toy.getBrand()).toBe("string");
            expect(typeof toy.getMaterial()).toBe("string");
            expect(typeof toy.getBatteryRequired()).toBe("string");
            expect(typeof toy.getEducational()).toBe("string");
        });

        it("should throw when a required field is missing from the parsed XML row", () => {
            const incompleteRow = { ...validXmlRow };
            delete (incompleteRow as any).Brand;

            expect(() => mapper.map(incompleteRow)).toThrow();
        });
    });

    describe("reverseMap()", () => {
        it("should wrap each field back into a single-element array", () => {
            const toy = mapper.map(validXmlRow);
            const result = mapper.reverseMap(toy);

            expect(result).toEqual({
                Type: ["Plush Toy"],
                AgeGroup: ["13+"],
                Brand: ["FunTime"],
                Material: ["Fabric"],
                BatteryRequired: ["Yes"],
                Educational: ["Yes"]
            });
        });

        it("should be a lossless round trip (map -> reverseMap -> map)", () => {
            const toy = mapper.map(validXmlRow);
            const reversed = mapper.reverseMap(toy);
            const remapped = mapper.map(reversed);

            expect(remapped).toEqual(toy);
        });
    });
});