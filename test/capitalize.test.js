import { expect } from 'chai';
import capitalize from '../src/capitalize.js';

describe('capitalize.js tests', function() {

    it('should capitalize a letter', function () {
        expect(capitalize('a')).to.equal('A');
    });

    it('should capitalize first letter in a string', function () {
        expect(capitalize('word')).to.equal('Word');
    });

    it('should not caplitalize already capitalized string', function () {
        expect(capitalize('Word')).to.equal('Word');
    });

    it('should not work with int', function () {
        expect(capitalize(10)).to.throw
    });



});
