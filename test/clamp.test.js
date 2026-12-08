import { expect } from 'chai';
import clamp from '../src/clamp.js';

describe('clamp.js tests', function() {

    it('should return 5', function () {
        expect(clamp(100, 0, 5)).to.equal(5);
    });

    it('should return -50', function () {
        expect(clamp(-100, -50, 5)).to.equal(-50);
    });

    it('should throw', function () {
        expect(clamp(-100, "string", 5)).to.throw
    });

    it('should throw', function () {
        expect(clamp(0, 0, 0)).to.equal(0);
    });



});