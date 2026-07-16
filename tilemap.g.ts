// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile7 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`18001800010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010101010505050501010505050101050101010501010505050501010303030301010503030101050101010501010505050501010101010101010301010101050101010501010505050501010101010101010101010101050505050501010502020201010101010505050505050101050303030301010502020201010101010303030303050101050101010101010502020201010101010101010101050101050101010501010502020201010501050101010101020101050101010501010504040401010501050101050101020101050101010501010505050501010501050101050101030101030101010301010505050501010501050101050101010101010101010101010505050501010505050101050101050501010101010101010505050501010303030101050101050301050505050501010505050501010101010101030101050101030303030301010505050501010101010101010101050101010101010101010303030301010101010101010101030101010101010101010101010101010101010101010101010101010101010101010101010101050505050505050505050505050505050202020205050505050505020202020202050202020205050404040405050205050505040402040402050404040205050202020205050205050505020202020202050505050205050204040205050205050505040404040404050205050405050205050405050405`, img`
........................
........................
.2222..222..2...2..2222.
.......2....2...2..2222.
............2...2..2222.
............22222..2222.
....222222..2......2222.
.........2..2......2222.
.........2..2...2..2222.
.2.2.....2..2...2..2222.
.2.2..2..2..2...2..2222.
.2.2..2............2222.
.2.2..2............2222.
.222..2..22........2222.
......2..2..22222..2222.
.........2.........2222.
.........2..............
........................
........................
222222222222222222222222
222222222222222222222222
222222222222222222222222
222222222222222222222222
222222222222222222222222
`, [myTiles.transparency16,myTiles.tile1,myTiles.tile2,myTiles.tile4,myTiles.tile7,myTiles.tile5], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile1":
            case "tile3":return tile3;
            case "myTile3":
            case "tile5":return tile5;
            case "myTile4":
            case "tile6":return tile6;
            case "myTile5":
            case "tile7":return tile7;
            case "myTile2":
            case "tile4":return tile4;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
