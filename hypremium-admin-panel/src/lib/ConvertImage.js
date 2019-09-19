import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../services/utilities';
const apiName = 'inventory-service';
const path = '/products/upload';

export const uploadImage = data => {
  return new Promise((success, failure) => {
    Auth.currentSession().then(session => {
      const jwtToken = session.idToken.jwtToken;
      const myInit = {
        body: { data },
        ...setHeaders(jwtToken)
      };
      API.post(apiName, path, myInit)
        .then(response => success(response))
        .catch(error => failure(error));
    });
  });
};

export const prepForUpload = arr => {
  return arr.map(el => {
    const lowerIndex = el.indexOf(',') + 1;
    const upperIndex = el.length;
    return el.substring(lowerIndex, upperIndex);
  });
};

export const uploadArray = arrayOfImages => {
  const preppedArray = prepForUpload(arrayOfImages);

  return new Promise(async (success, failure) => {
    const results = await preppedArray.map(async image => {
      try {
        const imageURLS = await uploadImage(image);
        return imageURLS;
      } catch (error) {
        failure(error);
      }
    });
    await Promise.all(results).then(imgURLS => {
      const response = Object.keys(imgURLS[0]).map(key => {
        const arr = imgURLS.map(object => {
          return object[key];
        });
        return { [key]: arr };
      });
      success(response);
    });
  });
};

const convertToBaseSixtyFour = file => {
  const reader = new FileReader();
  return new Promise((success, failure) => {
    reader.readAsDataURL(file);
    reader.onload = () => {
      success(reader.result);
    };
    reader.onerror = error => {
      failure(error);
    };
  });
};

const convertObjToArray = files => {
  const array = [];
  for (let key in files) {
    if (key === 'length' || key === 'item') continue;
    array.push(files[key]);
  }
  return array;
};

export const convert = files => {
  const fileArray = convertObjToArray(files);
  return new Promise(async (success, failure) => {
    const resultFromConversion = await fileArray.map(async file => {
      try {
        return await convertToBaseSixtyFour(file);
      } catch (error) {
        failure(error);
      }
    });
    await Promise.all(resultFromConversion).then(imgs => success(imgs));
  });
};
