import admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      "project_id": "infycode-fe941",
      "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCajdOgRpHFT0PE\nE5a9VwaBq//1ka/rh4W9peomx2PpPd1I/aizBir7PooLaSTT2nh/rG5DifdRevMs\n4Vl/0/MtQRJ5LbmTHuj8pFlB3WBkGQftkYOuadThhufLYdBajtHV3ntzOesODc1R\npVjUFRhkbmPuHib12iSGlvtfyzpCzDHmQ+sqjB6VnCKWqST9sS/HII40EN2XF6aq\nxHn4Fy6vBjaURVMqnrLR1q4ve5E7VcXS4fk9/gqDrF66tG5KbzOalbAa/omCBObw\ng+gEBZsV3pMN0jY1TWTW51qwmFBqWIjQ/FHmcMfS4Fe/7O0R03LrIVvxby4FeNu2\ndxTOuINDAgMBAAECggEACB/ZeyPBZFrvsRUK0QHnekyOkgmhBSOAIO8YneGrzcrJ\nhZ2GPO3NSeXtNjXq0HfgfP9eYnxdYYRWs27ET0vWw+Fy4xTZ5UVPn+xBxJ7PAyQI\n2gMb3OVYBtGIAMx5A1Y5WJivWDFcuup4G6SN+5+BHq3XvDvnY/geJP3t0ZsYOCed\njY17xwGNJuxiHQDz4e42S5O9RNQC/h+2dWtUv+GZtcR1T5w2aLGCj2BWtsV3PPtf\nlMnCdwNzldeGbP3EHYUdgfZ3z6Q48U/PLpqNgQPhDM6oSPWxcJxAVxDMNiXfRsoQ\nmVWVZ4Tj9K56OePKzovOFHqR6MoPJy+iniW1NPYkOQKBgQDMnp6svCDuySX9SrRi\n+ZbY3h85T6NrGnwqQKQ52ZXDf+Kswh5ZnRt4v9yJ/yqeKzx/m9Tmn5GZ9JsUbzBb\nW8MBcCv40PInAF1yGEqxdR6V/6Tn4gK1EEsYjoi8mucfu7+F2v39IbZr6/IzDCQ1\nQ1tdY5wOgZERl2QakqsXXZCQmQKBgQDBXOJx1+WvHlY7h2CP7gasXCpuP3Y5Q5Yh\nLgUwfkDXt47IH7wFfIMxLBVB6NQCOc9GEKaB5yQmnutEPNIAFDq2nv67qPhr1x9m\n/hEGcCRQj3NMj8uGmYLozp1VwnBFWWM7EQHWd6BXkiStWb8k4LAOVQhRUnb9g9/p\n/9rWC66wOwKBgHbuSzQDNPEVoSsT3L0abP8oO+XH0ChUgI7ee5XUTiQPlOTs/07+\n7hTFD5513YOJheR14s0ZOjvN3MWHyweO0k1nsWcxq03X/HhwfhmfBWQR7vuIdiJf\nkgZ38ioNrwDW038txir3CVy5C1F4YSNEPzqMxwv3ayZaZCi9zwwJqhkhAoGBAKdZ\nTGJbCF5XUyqSL/BhgUULP23LXvaQmA5/Vd5yZoxMQTbSwFe/O4wDKyKv70092zY4\nkuM6uP7z64pTWSzYVThYwv6HbvlmZbctjG6V/9f5T0Cj8vG7SqFSsLjYX3KlukwU\nnBKR1iP0R+oAEn5IOBcvYNOBG5qt180dsrgtxDKhAoGBALZX+clRq9iYJ+fc/XWO\nzpYUarnyPs7oDnDspQBu3xOhGGeLvGkOLDdQ5Ud3Cs8T51dG/3d32ZSGcsnm/aFw\n4PHeRw9M/ruBDdsan6PxaV14T01obD53qw2fAyJKcv8a2J3ML+CZ8cpGxYgTnFnV\nTy9KeMmoJRk3dwZ7Cz2fGsQh\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-fbsvc@infycode-fe941.iam.gserviceaccount.com",
    }),
    databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL
  });
}

const db = admin.database();

export { db };