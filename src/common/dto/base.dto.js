class BaseDto {
    
    constructor(data = {}) {
        this._raw = data;
        this._errors = [];
        this._data = data;
    }

    schema() {
        throw new Error(`${this.constructor.name} must implement schema()`);
    }

    static from(data) {
        const instance = new this(data);
        instance._validate();
        return instance;
    }

    _validate() {
        const { error, value } = this.schema().validate(this._raw, {
            abortEarly: false,
            stripUnknown: true,
            convert: true,
        });

        if (error) {
            this._errors = error.details.map((e) => e.message);
        } else {
            Object.assign(this, value);
            this._data = value;
        }
    }

    isValid() {
        return this._errors.length === 0;
    }

    getErrors() {
        return this._errors;
    }

    toJSON() {
        return this._data;
    }
}

export default BaseDto;